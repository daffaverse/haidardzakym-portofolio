/**
 * Automated Editable PowerPoint (.pptx) Generator — 100% Light Editorial & Bilingual (EN / ID)
 * Creative Portfolio — Haidar Dzaky Musyaffa
 *
 * Design Principles Applied:
 * 1. ZERO black or dark-gray page/card/chip backgrounds — 100% Warm Alabaster & Crisp Ivory surfaces
 *    with distinct hairline borders (subtle/transparent + clear boundary lines).
 * 2. Clean header guide line separating Header (Navbar + Section/Language badge) from Slide Body.
 * 3. Clean open footer (no heavy footer block bar).
 * 4. Full Bilingual support: `--lang=en` (default polished English) & `--lang=id` (natural Indonesian).
 *
 * Usage:
 *   npm run pptx        -> output/Haidar-Dzaky-Creative-Portfolio.pptx (English, 13 slides)
 *   npm run pptx:id     -> output/Haidar-Dzaky-Creative-Portfolio-ID.pptx (Indonesian, 13 slides)
 *   npm run pptx:cover  -> output/Haidar-Dzaky-Slide1-Cover.pptx (English Slide 1 preview)
 */

import fs from 'node:fs';
import path from 'node:path';
import PptxGenJS from 'pptxgenjs';
import sharp from 'sharp';
import { DEFAULT_LANG, getPortfolioData, TECH_LOGOS } from '../src/data/portfolioData.ts';

const ROOT_DIR = process.cwd();
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const OUTPUT_DIR = path.join(ROOT_DIR, 'output');

const langArg = process.argv.find((a) => a.startsWith('--lang='));
const LANG = langArg && langArg.split('=')[1] === 'id' ? 'id' : DEFAULT_LANG;
const ONLY_SLIDE_1 = process.argv.includes('--slide=1');

const DATA = getPortfolioData(LANG);

const fileSuffix = ONLY_SLIDE_1
  ? LANG === 'id'
    ? 'Haidar-Dzaky-Slide1-Cover-ID.pptx'
    : 'Haidar-Dzaky-Slide1-Cover.pptx'
  : LANG === 'id'
    ? 'Haidar-Dzaky-Creative-Portfolio-ID.pptx'
    : 'Haidar-Dzaky-Creative-Portfolio.pptx';

const OUTPUT_FILE = path.join(OUTPUT_DIR, fileSuffix);

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

// 100% Light Architectural Forest & Forge Palette (Hex without #)
const C = {
  CANVAS: 'F4F1EA', // Warm Alabaster main slide canvas
  SURFACE: 'FAF8F4', // Crisp light card / chip fill
  SURFACE_TINT: 'ECE7DA', // Subtle warm architectural band / hover tint
  SURFACE_SAGE: 'EDF2EE', // Very soft light sage-ivory tint for featured callout cards
  BORDER: 'C5BEB0', // Distinct hairline border for light cards & tech chips
  BORDER_STRONG: '9FA9A3', // Stronger neutral divider
  FOREST: '1B4332', // Signature Deep Cypress Green (titles, active pill, portrait circle)
  PINE: '2D6A4F', // Secondary green accent border
  COPPER: 'C86D3B', // Macho focal accent (10% rule: badges, header accent tick, bullets, CTAs)
  COPPER_TEXT: 'B25624', // High-contrast Burnished Copper for readable text on light backgrounds
  INK: '111513', // Primary bold & title ink (high-contrast black-charcoal text)
  INK_MUTED: '4A534E', // Regular body text (makes **bold** ink pop decisively)
  WHITE: 'FFFFFF',
};

const FONT = {
  DISPLAY: 'Impact',
  SANS: 'Segoe UI',
  MONO: 'Consolas',
};

const SLIDE_TARGETS = {
  home: 1,
  profile: 2,
  experience: 5,
  projects: 6,
  achievements: 11,
  certifications: 12,
};

const imageCache = new Map();

/**
 * Resolves `/portfolio/...` assets (auto-preferring real .png/.webp/.jpg over .svg placeholders)
 * and renders crisp high-DPI transparent PNG base64 strings.
 */
async function renderAssetToBase64(publicRelPath, targetWInches, targetHInches, mode = 'cover') {
  const cacheKey = `${publicRelPath}|${targetWInches.toFixed(2)}x${targetHInches.toFixed(2)}|${mode}`;
  if (imageCache.has(cacheKey)) return imageCache.get(cacheKey);

  const cleanRel = publicRelPath.replace(/^\//, '');
  let absPath = path.join(PUBLIC_DIR, cleanRel);

  const parsed = path.parse(absPath);
  for (const ext of ['.png', '.webp', '.jpg', '.jpeg', '.svg']) {
    const candidate = path.join(parsed.dir, `${parsed.name}${ext}`);
    if (fs.existsSync(candidate) && (ext !== '.svg' || !fs.existsSync(absPath) || parsed.ext === '.svg')) {
      if (ext !== '.svg') {
        absPath = candidate;
        break;
      }
    }
  }

  if (!fs.existsSync(absPath)) {
    throw new Error(`Missing portfolio asset: ${absPath}`);
  }

  const pxW = Math.max(64, Math.round(targetWInches * 180));
  const pxH = Math.max(64, Math.round(targetHInches * 180));

  const isSvg = absPath.toLowerCase().endsWith('.svg');
  let pipeline = sharp(absPath, { density: 240 });

  if (mode === 'cutout' && !isSvg) {
    const trimmedBuf = await pipeline.trim().png().toBuffer();
    pipeline = sharp(trimmedBuf);
  }

  const fit = mode === 'contain' || mode === 'cutout' ? 'contain' : 'cover';
  const buf = await pipeline
    .resize(pxW, pxH, {
      fit,
      position: mode === 'cutout' ? 'south' : 'centre',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  const dataUri = `image/png;base64,${buf.toString('base64')}`;
  imageCache.set(cacheKey, dataUri);
  return dataUri;
}

/**
 * Parses `**important words**` into assertive high-contrast rich-text runs.
 */
function parseRichBold(text, { strongColor = C.INK, mutedColor = C.INK_MUTED, fontSize = 11.5, fontFace = FONT.SANS } = {}) {
  const parts = text.split(/(\*\*.*?\*\*)/g).filter(Boolean);
  return parts.map((part) => {
    const isBold = part.startsWith('**') && part.endsWith('**');
    const clean = isBold ? part.slice(2, -2) : part;
    return {
      text: clean,
      options: {
        bold: isBold,
        color: isBold ? strongColor : mutedColor,
        fontSize,
        fontFace,
      },
    };
  });
}

/**
 * Builds rich bullet lists with Copper square markers and assertive bold highlights.
 */
function buildRichBullets(items, { strongColor = C.INK, mutedColor = C.INK_MUTED, fontSize = 11, spaceAfter = 7 } = {}) {
  const runs = [];
  items.forEach((item, idx) => {
    const segs = parseRichBold(item, { strongColor, mutedColor, fontSize });
    segs.forEach((seg, sIdx) => {
      const opts = { ...seg.options };
      if (sIdx === 0) {
        opts.bullet = { code: '25AA', color: C.COPPER };
      }
      if (sIdx === segs.length - 1) {
        opts.paraSpaceAfter = spaceAfter;
        if (idx < items.length - 1) {
          opts.breakLine = true;
        }
      }
      runs.push({ text: seg.text, options: opts });
    });
  });
  return runs;
}

/**
 * Sets up the 100% Light Slide Canvas, Top Pill Navbar, Bilingual Indicator,
 * AND the horizontal Header-to-Body Guide Line!
 */
function setupSlideChrome(pptx, slide, { activeNavId = null, sectionTag = '', headerKicker = '' } = {}) {
  slide.background = { color: C.CANVAS };

  // Subtle top brand accent hairline
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.05,
    fill: { color: C.FOREST },
    line: { color: C.FOREST, width: 0 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 2.6,
    h: 0.05,
    fill: { color: C.COPPER },
    line: { color: C.COPPER, width: 0 },
  });

  // Language Indicator Badge in Top-Right Header (`EN | ID`)
  const langLabel = LANG === 'en' ? 'EN  |  id' : 'en  |  ID';
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 11.82,
    y: 0.21,
    w: 0.84,
    h: 0.34,
    rectRadius: 0.08,
    fill: { color: C.SURFACE, transparency: 10 },
    line: { color: C.BORDER, width: 0.85 },
  });
  slide.addText(langLabel, {
    x: 11.82,
    y: 0.21,
    w: 0.84,
    h: 0.34,
    align: 'center',
    valign: 'middle',
    fontFace: FONT.MONO,
    fontSize: 8,
    bold: true,
    color: C.FOREST,
    margin: 0,
  });

  if (activeNavId) {
    let cursorX = 0.68;
    const navY = 0.2;

    for (const nav of DATA.navbar) {
      const isActive = nav.id === activeNavId;
      const pillW = Math.max(1.12, nav.label.length * 0.102 + 0.38);
      const targetSlide = SLIDE_TARGETS[nav.id] || 1;

      if (isActive) {
        slide.addShape(pptx.ShapeType.roundRect, {
          x: cursorX,
          y: navY,
          w: pillW,
          h: 0.36,
          rectRadius: 0.5,
          fill: { color: C.FOREST },
          line: { color: C.COPPER, width: 1.2 },
        });
      }

      slide.addText(nav.label, {
        x: cursorX,
        y: navY,
        w: pillW,
        h: 0.36,
        align: 'center',
        valign: 'middle',
        fontFace: FONT.SANS,
        fontSize: 8.5,
        bold: true,
        charSpacing: 1.1,
        underline: isActive ? { style: 'sng', color: C.COPPER } : undefined,
        color: isActive ? C.CANVAS : C.INK_MUTED,
        hyperlink: { slide: targetSlide, tooltip: nav.label },
        margin: 0,
      });

      cursorX += pillW + 0.11;
    }

    if (sectionTag) {
      slide.addText(sectionTag, {
        x: 9.05,
        y: navY,
        w: 2.65,
        h: 0.36,
        align: 'right',
        valign: 'middle',
        fontFace: FONT.MONO,
        fontSize: 8.2,
        bold: true,
        color: C.COPPER_TEXT,
        margin: 0,
      });
    }
  } else if (headerKicker) {
    // Cover / Closing Header Kicker above the header guide line
    slide.addText(headerKicker, {
      x: 0.68,
      y: 0.21,
      w: 9.8,
      h: 0.34,
      valign: 'middle',
      fontFace: FONT.MONO,
      fontSize: 9,
      bold: true,
      color: C.COPPER_TEXT,
      margin: 0,
    });
  }

  // =========================================================================
  // HEADER-TO-BODY GUIDE LINE (Garis bantu pembeda Header dan Body)
  // =========================================================================
  slide.addShape(pptx.ShapeType.line, {
    x: 0.68,
    y: 0.68,
    w: 11.98,
    h: 0,
    line: { color: C.BORDER, width: 1 },
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 0.68,
    y: 0.68,
    w: 1.35,
    h: 0,
    line: { color: C.COPPER, width: 2.25 },
  });
}

/**
 * Adds a light-bordered documentation photo frame honoring variable aspect ratios.
 */
async function addFramedPhoto(pptx, slide, mediaSlot, { x, y, w, h, hyperlink = undefined }) {
  const mode = mediaSlot.aspectHint === 'contain' ? 'contain' : 'cover';

  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.04,
    fill: { color: C.SURFACE, transparency: 8 },
    line: { color: C.BORDER, width: 1 },
  });

  const pad = mode === 'contain' ? 0.07 : 0.04;
  const imgData = await renderAssetToBase64(mediaSlot.src, w - pad * 2, h - pad * 2, mode);

  slide.addImage({
    data: imgData,
    x: x + pad,
    y: y + pad,
    w: w - pad * 2,
    h: h - pad * 2,
    hyperlink,
  });
}

/**
 * Renders official Tech Stack SVG logos inside LIGHT / TRANSLUCENT bordered chips!
 */
async function addTechBadgeRow(pptx, slide, techKeys, { x, y, chipH = 0.38, maxPerRow = 7 }) {
  let curX = x;
  let curY = y;

  for (let i = 0; i < techKeys.length; i++) {
    if (i > 0 && i % maxPerRow === 0) {
      curX = x;
      curY += chipH + 0.08;
    }
    const tech = TECH_LOGOS[techKeys[i]];
    if (!tech) continue;

    const labelW = tech.name.length * 0.072 + 0.52;
    const chipW = Math.max(1.05, labelW);

    // Light translucent surface + visible crisp border (NO black/dark background!)
    slide.addShape(pptx.ShapeType.roundRect, {
      x: curX,
      y: curY,
      w: chipW,
      h: chipH,
      rectRadius: 0.07,
      fill: { color: C.SURFACE, transparency: 14 },
      line: { color: C.BORDER, width: 1 },
    });

    const iconSize = chipH - 0.12;
    const iconData = await renderAssetToBase64(tech.logo, iconSize, iconSize, 'contain');
    slide.addImage({
      data: iconData,
      x: curX + 0.08,
      y: curY + 0.06,
      w: iconSize,
      h: iconSize,
    });

    slide.addText(tech.name, {
      x: curX + iconSize + 0.13,
      y: curY,
      w: chipW - iconSize - 0.17,
      h: chipH,
      valign: 'middle',
      fontFace: FONT.SANS,
      fontSize: 8,
      bold: true,
      color: C.INK,
      margin: 0,
    });

    curX += chipW + 0.09;
  }
}

async function generatePortfolioDeck() {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE'; // 13.333 x 7.5 inches (16:9)
  pptx.author = DATA.cover.fullName;
  pptx.company = DATA.cover.university;
  pptx.subject = 'Creative Software, Cloud & DevOps Portfolio';
  pptx.title = `${DATA.cover.fullName} — Portfolio (${LANG.toUpperCase()})`;

  // =========================================================================
  // SLIDE 1 — BAGIAN 1: COVER / JUDUL (100% Light + Clean Previous Footer!)
  // =========================================================================
  {
    const s = pptx.addSlide();
    setupSlideChrome(pptx, s, { headerKicker: DATA.uiLabels.coverKicker });

    // Subtle warm light architectural band behind giant PORTFOLIO title
    s.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 1.25,
      w: 13.333,
      h: 3.45,
      fill: { color: C.SURFACE_TINT, transparency: 25 },
      line: { color: C.BORDER, width: 0.75 },
    });

    // Giant Full-Bleed Poster Word "PORTFOLIO" in Deep Cypress Green
    s.addText(DATA.cover.giantTitle, {
      x: 0.25,
      y: 1.22,
      w: 12.83,
      h: 3.5,
      align: 'center',
      valign: 'middle',
      fontFace: FONT.DISPLAY,
      fontSize: 154,
      bold: true,
      charSpacing: 5,
      color: C.FOREST,
      margin: 0,
    });

    // Foreground Cutout Portrait anchored flush to bottom of 16:9 slide (y + h = 7.50")
    const heroW = 4.45;
    const heroH = 5.42;
    const heroImg = await renderAssetToBase64(DATA.cover.cutoutPortrait.src, heroW, heroH, 'cutout');
    s.addImage({
      data: heroImg,
      x: (13.333 - heroW) / 2,
      y: 7.5 - heroH,
      w: heroW,
      h: heroH,
    });

    // Light Translucent Ivory Name & Role Banner with crisp Copper border (NO dark box!)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 2.05,
      y: 5.38,
      w: 9.23,
      h: 0.98,
      rectRadius: 0.05,
      fill: { color: C.SURFACE, transparency: 8 },
      line: { color: C.COPPER, width: 1.5 },
    });

    s.addText(DATA.cover.spacedName, {
      x: 2.15,
      y: 5.43,
      w: 9.03,
      h: 0.46,
      align: 'center',
      valign: 'middle',
      fontFace: FONT.SANS,
      fontSize: 18.5,
      bold: true,
      color: C.INK,
      margin: 0,
    });

    s.addText(
      parseRichBold(DATA.cover.roleTagline, {
        strongColor: C.FOREST,
        mutedColor: C.INK_MUTED,
        fontSize: 10,
      }),
      {
        x: 2.15,
        y: 5.89,
        w: 9.03,
        h: 0.38,
        align: 'center',
        valign: 'middle',
        margin: 0,
      }
    );

    // Clean Previous-Version Style Footer (NO footer background bar — clean floating left & right text!)
    s.addText(DATA.cover.email, {
      x: 0.68,
      y: 6.78,
      w: 4.5,
      h: 0.38,
      fontFace: FONT.SANS,
      fontSize: 11.5,
      bold: true,
      underline: { style: 'sng', color: C.COPPER },
      color: C.INK,
      hyperlink: { url: `mailto:${DATA.cover.email}` },
      margin: 0,
    });

    s.addText(DATA.cover.university, {
      x: 8.15,
      y: 6.78,
      w: 4.5,
      h: 0.38,
      align: 'right',
      fontFace: FONT.SANS,
      fontSize: 11.5,
      bold: true,
      color: C.FOREST,
      margin: 0,
    });
  }

  if (ONLY_SLIDE_1) {
    await pptx.writeFile({ fileName: OUTPUT_FILE });
    const stat = fs.statSync(OUTPUT_FILE);
    console.log(`SUCCESS: Generated Slide 1 (${LANG.toUpperCase()}) -> ${OUTPUT_FILE} (${Math.round(stat.size / 1024)} KB)`);
    return;
  }

  // =========================================================================
  // SLIDE 2 — BAGIAN 2.1: PROFILE — ABOUT ME & BIODATA (Light)
  // =========================================================================
  {
    const s = pptx.addSlide();
    setupSlideChrome(pptx, s, { activeNavId: 'profile', sectionTag: DATA.uiLabels.aboutSectionTag });

    s.addText(DATA.profile.greetingHeadline, {
      x: 0.68,
      y: 0.88,
      w: 7.2,
      h: 1.82,
      fontFace: FONT.DISPLAY,
      fontSize: 56,
      lineSpacingMultiple: 0.92,
      color: C.FOREST,
      margin: 0,
    });

    s.addShape(pptx.ShapeType.rect, {
      x: 0.68,
      y: 2.8,
      w: 1.65,
      h: 0.055,
      fill: { color: C.COPPER },
      line: { color: C.COPPER, width: 0 },
    });

    s.addText(
      parseRichBold(DATA.profile.summaryParagraph, {
        strongColor: C.INK,
        mutedColor: C.INK_MUTED,
        fontSize: 11.8,
      }),
      {
        x: 0.68,
        y: 3.0,
        w: 7.35,
        h: 2.15,
        valign: 'top',
        lineSpacingMultiple: 1.28,
        margin: 0,
      }
    );

    // Light Bordered Quick Biodata Cards
    DATA.profile.biodataQuickFacts.forEach((fact, idx) => {
      const cardY = 5.25 + idx * 0.44;
      s.addShape(pptx.ShapeType.roundRect, {
        x: 0.68,
        y: cardY,
        w: 7.35,
        h: 0.36,
        rectRadius: 0.06,
        fill: { color: C.SURFACE, transparency: 12 },
        line: { color: C.BORDER, width: 1 },
      });
      s.addText(fact.label.toUpperCase(), {
        x: 0.82,
        y: cardY,
        w: 1.95,
        h: 0.36,
        valign: 'middle',
        fontFace: FONT.MONO,
        fontSize: 8.5,
        bold: true,
        color: C.COPPER_TEXT,
        margin: 0,
      });
      s.addText(parseRichBold(fact.value, { strongColor: C.INK, mutedColor: C.INK_MUTED, fontSize: 9.5 }), {
        x: 2.8,
        y: cardY,
        w: 5.1,
        h: 0.36,
        valign: 'middle',
        margin: 0,
      });
    });

    // Clean Bottom Contact Links
    const contacts = [
      { label: `in/${DATA.profile.contacts.linkedinLabel}`, url: DATA.profile.contacts.linkedinUrl },
      { label: DATA.profile.contacts.email, url: `mailto:${DATA.profile.contacts.email}` },
      { label: `github/${DATA.profile.contacts.githubLabel}`, url: DATA.profile.contacts.githubUrl },
      { label: DATA.profile.contacts.phone, url: DATA.profile.contacts.whatsappUrl },
    ];
    let cX = 0.68;
    for (const c of contacts) {
      const cW = c.label.length * 0.082 + 0.34;
      s.addText(c.label, {
        x: cX,
        y: 6.76,
        w: cW,
        h: 0.35,
        valign: 'middle',
        fontFace: FONT.SANS,
        fontSize: 9.5,
        bold: true,
        underline: { style: 'sng', color: C.COPPER },
        color: C.INK,
        hyperlink: { url: c.url },
        margin: 0,
      });
      cX += cW + 0.18;
    }

    // Right Column: Light Sage-Tinted Geometric Circle + Forest/Copper Ring + Cutout Portrait
    s.addShape(pptx.ShapeType.ellipse, {
      x: 8.65,
      y: 2.15,
      w: 3.9,
      h: 3.9,
      fill: { color: C.SURFACE_SAGE },
      line: { color: C.FOREST, width: 2 },
    });
    s.addShape(pptx.ShapeType.ellipse, {
      x: 8.82,
      y: 2.32,
      w: 3.56,
      h: 3.56,
      fill: { color: C.SURFACE, transparency: 30 },
      line: { color: C.COPPER, width: 1.25 },
    });
    const aboutImg = await renderAssetToBase64(DATA.profile.aboutCutout.src, 3.85, 5.2, 'cutout');
    s.addImage({
      data: aboutImg,
      x: 8.55,
      y: 1.35,
      w: 3.85,
      h: 5.2,
    });
  }

  // =========================================================================
  // SLIDE 3 — BAGIAN 2.2: FORMAL EDUCATION — UNS ONLY (Light)
  // =========================================================================
  {
    const s = pptx.addSlide();
    setupSlideChrome(pptx, s, { activeNavId: 'profile', sectionTag: DATA.uiLabels.eduSectionTag });
    const edu = DATA.profile.education;

    await addFramedPhoto(pptx, s, edu.documentation[0], { x: 0.68, y: 0.92, w: 4.85, h: 2.75 });
    await addFramedPhoto(pptx, s, edu.documentation[1], { x: 0.68, y: 3.82, w: 2.28, h: 3.12 });
    await addFramedPhoto(pptx, s, edu.documentation[2], { x: 3.1, y: 3.82, w: 2.43, h: 3.12 });

    s.addText(DATA.uiLabels.eduHeading, {
      x: 5.88,
      y: 0.85,
      w: 6.75,
      h: 1.15,
      fontFace: FONT.DISPLAY,
      fontSize: 58,
      color: C.FOREST,
      margin: 0,
    });

    const unsLogo = await renderAssetToBase64(edu.logo, 0.95, 0.95, 'contain');
    s.addImage({ data: unsLogo, x: 5.88, y: 2.15, w: 0.95, h: 0.95 });

    s.addText(edu.institution, {
      x: 6.98,
      y: 2.12,
      w: 5.65,
      h: 0.42,
      fontFace: FONT.SANS,
      fontSize: 17.5,
      bold: true,
      color: C.INK,
      margin: 0,
    });

    s.addText(
      parseRichBold(`**${edu.degree}**  |  ${edu.gpaLabel} **${edu.gpa}**`, {
        strongColor: C.INK,
        mutedColor: C.INK_MUTED,
        fontSize: 11.8,
      }),
      { x: 6.98, y: 2.54, w: 5.65, h: 0.32, margin: 0 }
    );

    s.addText(edu.period, {
      x: 6.98,
      y: 2.86,
      w: 3.0,
      h: 0.26,
      fontFace: FONT.MONO,
      fontSize: 10.5,
      bold: true,
      color: C.COPPER_TEXT,
      margin: 0,
    });

    s.addShape(pptx.ShapeType.line, {
      x: 5.88,
      y: 3.24,
      w: 6.75,
      h: 0,
      line: { color: C.FOREST, width: 1.75 },
    });

    // Light Sage-Ivory Publication Card with Forest & Copper Accent Border (NO dark card!)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 5.88,
      y: 3.44,
      w: 6.75,
      h: 1.18,
      rectRadius: 0.05,
      fill: { color: C.SURFACE_SAGE },
      line: { color: C.PINE, width: 1.25 },
    });
    s.addShape(pptx.ShapeType.rect, {
      x: 5.88,
      y: 3.44,
      w: 0.08,
      h: 1.18,
      fill: { color: C.COPPER },
      line: { color: C.COPPER, width: 0 },
    });

    s.addText(DATA.uiLabels.eduPublicationBadge, {
      x: 6.1,
      y: 3.54,
      w: 5.2,
      h: 0.26,
      fontFace: FONT.MONO,
      fontSize: 8.5,
      bold: true,
      color: C.COPPER_TEXT,
      margin: 0,
    });

    s.addText(edu.publicationTitle, {
      x: 6.1,
      y: 3.82,
      w: 6.35,
      h: 0.68,
      fontFace: FONT.SANS,
      fontSize: 12,
      bold: true,
      color: C.FOREST,
      valign: 'top',
      margin: 0,
    });

    s.addText(
      buildRichBullets(edu.highlights, {
        strongColor: C.INK,
        mutedColor: C.INK_MUTED,
        fontSize: 11,
        spaceAfter: 8,
      }),
      { x: 5.88, y: 4.82, w: 6.75, h: 1.25, valign: 'top', margin: 0 }
    );

    s.addText(DATA.uiLabels.eduToolsLabel, {
      x: 5.88,
      y: 6.1,
      w: 5.5,
      h: 0.26,
      fontFace: FONT.MONO,
      fontSize: 8.5,
      bold: true,
      color: C.INK_MUTED,
      margin: 0,
    });
    // Light translucent bordered tech chips!
    await addTechBadgeRow(pptx, s, edu.techStack, { x: 5.88, y: 6.42, chipH: 0.38, maxPerRow: 6 });
  }

  // =========================================================================
  // SLIDE 4 — BAGIAN 2.3: TECHNICAL & SOFT SKILLS + LIGHT TECH LOGO GRID
  // =========================================================================
  {
    const s = pptx.addSlide();
    setupSlideChrome(pptx, s, { activeNavId: 'profile', sectionTag: DATA.uiLabels.skillsSectionTag });
    const sk = DATA.profile.skills;

    s.addText(DATA.uiLabels.skillsHeading, {
      x: 0.68,
      y: 0.82,
      w: 12.0,
      h: 0.85,
      align: 'center',
      fontFace: FONT.DISPLAY,
      fontSize: 44,
      color: C.FOREST,
      margin: 0,
    });

    const skillsPortrait = await renderAssetToBase64(sk.cutoutPortrait.src, 2.85, 5.1, 'cutout');
    s.addImage({ data: skillsPortrait, x: 0.55, y: 1.95, w: 2.85, h: 5.1 });

    // Center: 3x5 Official Tech Stack Logo Grid on Light Translucent Bordered Cells
    s.addText(DATA.uiLabels.toolsGridHeading, {
      x: 3.52,
      y: 1.85,
      w: 3.95,
      h: 0.36,
      align: 'center',
      fontFace: FONT.MONO,
      fontSize: 10.5,
      bold: true,
      color: C.COPPER_TEXT,
      margin: 0,
    });

    const cols = 3;
    const cellW = 1.24;
    const cellH = 0.88;
    const gapX = 0.11;
    const gapY = 0.11;

    for (let i = 0; i < sk.featuredToolKeys.length; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const bx = 3.52 + col * (cellW + gapX);
      const by = 2.3 + row * (cellH + gapY);
      const tech = TECH_LOGOS[sk.featuredToolKeys[i]];

      s.addShape(pptx.ShapeType.roundRect, {
        x: bx,
        y: by,
        w: cellW,
        h: cellH,
        rectRadius: 0.08,
        fill: { color: C.SURFACE, transparency: 14 },
        line: { color: C.BORDER, width: 1 },
      });

      const iconData = await renderAssetToBase64(tech.logo, 0.44, 0.44, 'contain');
      s.addImage({ data: iconData, x: bx + (cellW - 0.44) / 2, y: by + 0.1, w: 0.44, h: 0.44 });

      s.addText(tech.name, {
        x: bx + 0.04,
        y: by + 0.57,
        w: cellW - 0.08,
        h: 0.25,
        align: 'center',
        fontFace: FONT.SANS,
        fontSize: 7.5,
        bold: true,
        color: C.INK,
        margin: 0,
      });
    }

    // Right Top Card: TECHNICAL SKILLS (Light Sage-Ivory Card with Cypress Green Border)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 7.72,
      y: 1.85,
      w: 4.95,
      h: 2.95,
      rectRadius: 0.06,
      fill: { color: C.SURFACE_SAGE },
      line: { color: C.FOREST, width: 1.4 },
    });

    s.addText(DATA.uiLabels.techSkillsCardHeading, {
      x: 7.92,
      y: 1.96,
      w: 4.55,
      h: 0.34,
      fontFace: FONT.SANS,
      fontSize: 12.5,
      bold: true,
      charSpacing: 1.2,
      color: C.FOREST,
      margin: 0,
    });

    const techFlatBullets = sk.technicalGroups.map((g) => `**${g.group}:** ${g.items.join(' • ')}`);
    s.addText(
      buildRichBullets(techFlatBullets, {
        strongColor: C.INK,
        mutedColor: C.INK_MUTED,
        fontSize: 9.7,
        spaceAfter: 5.5,
      }),
      { x: 7.92, y: 2.36, w: 4.58, h: 2.34, valign: 'top', margin: 0 }
    );

    // Right Bottom Card: SOFT SKILLS (Light Ivory Surface + Copper/Border Accent)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 7.72,
      y: 4.98,
      w: 4.95,
      h: 2.15,
      rectRadius: 0.06,
      fill: { color: C.SURFACE, transparency: 10 },
      line: { color: C.COPPER, width: 1.25 },
    });

    s.addText(DATA.uiLabels.softSkillsCardHeading, {
      x: 7.92,
      y: 5.08,
      w: 4.55,
      h: 0.34,
      fontFace: FONT.SANS,
      fontSize: 12.5,
      bold: true,
      charSpacing: 1.2,
      color: C.COPPER_TEXT,
      margin: 0,
    });

    s.addText(
      buildRichBullets(sk.softSkills, {
        strongColor: C.INK,
        mutedColor: C.INK_MUTED,
        fontSize: 9.5,
        spaceAfter: 3.5,
      }),
      { x: 7.92, y: 5.45, w: 4.58, h: 1.6, valign: 'top', margin: 0 }
    );
  }

  // =========================================================================
  // SLIDE 5 — BAGIAN 3: PROFESSIONAL EXPERIENCE (Light Bordered Split Cards)
  // =========================================================================
  {
    const s = pptx.addSlide();
    setupSlideChrome(pptx, s, { activeNavId: 'experience', sectionTag: DATA.uiLabels.expSectionTag });

    s.addText(DATA.uiLabels.expHeading, {
      x: 0.68,
      y: 0.8,
      w: 12.0,
      h: 0.82,
      fontFace: FONT.DISPLAY,
      fontSize: 44,
      color: C.FOREST,
      margin: 0,
    });

    for (let idx = 0; idx < DATA.experiences.length; idx++) {
      const exp = DATA.experiences[idx];
      const cardX = idx === 0 ? 0.68 : 6.82;
      const cardW = 5.85;

      s.addShape(pptx.ShapeType.roundRect, {
        x: cardX,
        y: 1.72,
        w: cardW,
        h: 5.38,
        rectRadius: 0.05,
        fill: { color: C.SURFACE, transparency: 10 },
        line: { color: idx === 0 ? C.FOREST : C.PINE, width: 1.35 },
      });

      const compLogo = await renderAssetToBase64(exp.companyLogo, 0.78, 0.78, 'contain');
      s.addImage({ data: compLogo, x: cardX + 0.22, y: 1.9, w: 0.78, h: 0.78 });

      s.addText(`${exp.company} — ${exp.location}`, {
        x: cardX + 1.12,
        y: 1.88,
        w: cardW - 1.3,
        h: 0.34,
        fontFace: FONT.SANS,
        fontSize: 13.5,
        bold: true,
        color: C.INK,
        margin: 0,
      });

      s.addText(`${exp.role.toUpperCase()}   |   ${exp.period}`, {
        x: cardX + 1.12,
        y: 2.24,
        w: cardW - 1.3,
        h: 0.28,
        fontFace: FONT.MONO,
        fontSize: 9,
        bold: true,
        color: C.COPPER_TEXT,
        margin: 0,
      });

      s.addShape(pptx.ShapeType.line, {
        x: cardX + 0.22,
        y: 2.78,
        w: cardW - 0.44,
        h: 0,
        line: { color: C.BORDER, width: 1.2 },
      });

      s.addText(
        buildRichBullets(exp.highlights, {
          strongColor: C.INK,
          mutedColor: C.INK_MUTED,
          fontSize: 10.2,
          spaceAfter: 6,
        }),
        { x: cardX + 0.22, y: 2.9, w: cardW - 0.44, h: 1.48, valign: 'top', margin: 0 }
      );

      await addTechBadgeRow(pptx, s, exp.techStack, {
        x: cardX + 0.22,
        y: 4.42,
        chipH: 0.34,
        maxPerRow: 5,
      });

      await addFramedPhoto(pptx, s, exp.documentation[0], {
        x: cardX + 0.22,
        y: 5.26,
        w: 3.35,
        h: 1.66,
      });
      await addFramedPhoto(pptx, s, exp.documentation[1], {
        x: cardX + 3.68,
        y: 5.26,
        w: 1.95,
        h: 1.66,
      });
    }
  }

  // =========================================================================
  // SLIDE 6 — BAGIAN 4.0: PROJECTS COVER & LIGHT INTERACTIVE DIRECTORY
  // =========================================================================
  {
    const s = pptx.addSlide();
    setupSlideChrome(pptx, s, { activeNavId: 'projects', sectionTag: DATA.uiLabels.projectsSectionTag });

    s.addText(DATA.projectsCover.giantTitle, {
      x: 0.68,
      y: 0.95,
      w: 8.8,
      h: 2.35,
      fontFace: FONT.DISPLAY,
      fontSize: 124,
      color: C.FOREST,
      margin: 0,
    });

    s.addText(DATA.projectsCover.subTitle, {
      x: 0.75,
      y: 3.22,
      w: 6.8,
      h: 0.85,
      fontFace: FONT.DISPLAY,
      fontSize: 44,
      charSpacing: 4,
      color: C.INK,
      margin: 0,
    });

    s.addText(DATA.projectsCover.helperNote, {
      x: 0.75,
      y: 4.08,
      w: 7.8,
      h: 0.45,
      fontFace: FONT.SANS,
      fontSize: 11,
      bold: true,
      color: C.INK_MUTED,
      margin: 0,
    });

    s.addShape(pptx.ShapeType.ellipse, {
      x: 9.35,
      y: 1.35,
      w: 3.1,
      h: 3.1,
      fill: { color: C.SURFACE_SAGE },
      line: { color: C.FOREST, width: 2 },
    });
    const projCutout = await renderAssetToBase64(DATA.projectsCover.cutoutPortrait.src, 3.2, 3.8, 'cutout');
    s.addImage({ data: projCutout, x: 9.3, y: 0.92, w: 3.2, h: 3.8 });

    // 4 Clickable Light-Bordered Project Thumbnail Boxes
    for (let i = 0; i < DATA.projects.length; i++) {
      const p = DATA.projects[i];
      const targetSlideNum = 7 + i;
      const boxW = 2.86;
      const boxX = 0.68 + i * (boxW + 0.18);
      const boxY = 4.78;

      s.addShape(pptx.ShapeType.roundRect, {
        x: boxX,
        y: boxY,
        w: boxW,
        h: 2.28,
        rectRadius: 0.05,
        fill: { color: C.SURFACE, transparency: 6 },
        line: { color: C.FOREST, width: 1.25 },
      });

      const thumbData = await renderAssetToBase64(p.mainThumbnail.src, boxW - 0.16, 1.32, 'cover');
      s.addImage({
        data: thumbData,
        x: boxX + 0.08,
        y: boxY + 0.08,
        w: boxW - 0.16,
        h: 1.32,
        hyperlink: { slide: targetSlideNum, tooltip: p.shortName },
      });

      s.addText(p.indexLabel, {
        x: boxX + 0.12,
        y: boxY + 1.46,
        w: 1.5,
        h: 0.26,
        fontFace: FONT.MONO,
        fontSize: 8.5,
        bold: true,
        color: C.COPPER_TEXT,
        margin: 0,
      });

      s.addText(`${p.shortName} ->`, {
        x: boxX + 0.12,
        y: boxY + 1.72,
        w: boxW - 0.24,
        h: 0.42,
        fontFace: FONT.SANS,
        fontSize: 11.5,
        bold: true,
        color: C.INK,
        hyperlink: { slide: targetSlideNum, tooltip: p.shortName },
        margin: 0,
      });
    }
  }

  // =========================================================================
  // SLIDES 7–10 — BAGIAN 4.1–4.4: 4 DEDICATED PROJECT SLIDES (100% Light!)
  // =========================================================================
  for (let i = 0; i < DATA.projects.length; i++) {
    const p = DATA.projects[i];
    const routeUrl = p.liveUrl || p.repoUrl || 'https://github.com/daffaverse';

    const s = pptx.addSlide();
    setupSlideChrome(pptx, s, {
      activeNavId: 'projects',
      sectionTag: `[ 04.${i + 1} // ${p.slug.toUpperCase()} ]`,
    });

    // Macho Copper Index Pill + Period
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.68,
      y: 0.84,
      w: 1.55,
      h: 0.34,
      rectRadius: 0.06,
      fill: { color: C.COPPER },
      line: { color: C.COPPER, width: 0 },
    });
    s.addText(p.indexLabel, {
      x: 0.68,
      y: 0.84,
      w: 1.55,
      h: 0.34,
      align: 'center',
      valign: 'middle',
      fontFace: FONT.MONO,
      fontSize: 9.2,
      bold: true,
      color: C.WHITE,
      margin: 0,
    });

    s.addText(p.period, {
      x: 2.38,
      y: 0.84,
      w: 3.4,
      h: 0.34,
      valign: 'middle',
      fontFace: FONT.MONO,
      fontSize: 10,
      bold: true,
      color: C.FOREST,
      margin: 0,
    });

    s.addText(p.title, {
      x: 0.68,
      y: 1.26,
      w: 11.95,
      h: 0.54,
      fontFace: FONT.DISPLAY,
      fontSize: 29,
      color: C.INK,
      margin: 0,
    });

    // Left Column: Light-Framed Interactive Browser Box Thumbnail + 2 Variable Docs
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.68,
      y: 1.92,
      w: 6.15,
      h: 3.38,
      rectRadius: 0.05,
      fill: { color: C.SURFACE },
      line: { color: C.FOREST, width: 1.5 },
    });

    // Light Tinted Browser Top Bar + Copper Route CTA
    s.addShape(pptx.ShapeType.rect, {
      x: 0.68,
      y: 1.92,
      w: 6.15,
      h: 0.38,
      fill: { color: C.SURFACE_SAGE },
      line: { color: C.BORDER, width: 0.85 },
    });

    s.addText(`ROUTE: ${p.internalRoute}`, {
      x: 0.85,
      y: 1.92,
      w: 3.4,
      h: 0.38,
      valign: 'middle',
      fontFace: FONT.MONO,
      fontSize: 8.5,
      bold: true,
      color: C.FOREST,
      margin: 0,
    });

    s.addText(p.ctaLabel, {
      x: 4.35,
      y: 1.96,
      w: 2.36,
      h: 0.3,
      align: 'center',
      valign: 'middle',
      fill: { color: C.COPPER },
      shape: pptx.ShapeType.roundRect,
      rectRadius: 0.08,
      fontFace: FONT.MONO,
      fontSize: 8,
      bold: true,
      color: C.WHITE,
      hyperlink: { url: routeUrl, tooltip: p.shortName },
      margin: 0,
    });

    const mainThumb = await renderAssetToBase64(p.mainThumbnail.src, 5.95, 2.82, 'contain');
    s.addImage({
      data: mainThumb,
      x: 0.78,
      y: 2.38,
      w: 5.95,
      h: 2.82,
      hyperlink: { url: routeUrl, tooltip: p.shortName },
    });

    await addFramedPhoto(pptx, s, p.documentation[0], {
      x: 0.68,
      y: 5.44,
      w: 3.78,
      h: 1.66,
    });
    await addFramedPhoto(pptx, s, p.documentation[1], {
      x: 4.6,
      y: 5.44,
      w: 2.23,
      h: 1.66,
    });

    // Right Column: Light Tech Stack Badges + Bold Highlights + Light Sage Architecture Box
    if (p.companyOrContextLogo) {
      const ctxLogo = await renderAssetToBase64(p.companyOrContextLogo, 0.56, 0.56, 'contain');
      s.addImage({ data: ctxLogo, x: 12.08, y: 0.8, w: 0.56, h: 0.56 });
    }

    s.addText(DATA.uiLabels.projectTechLabel, {
      x: 7.12,
      y: 1.92,
      w: 5.5,
      h: 0.28,
      fontFace: FONT.MONO,
      fontSize: 9,
      bold: true,
      color: C.COPPER_TEXT,
      margin: 0,
    });

    await addTechBadgeRow(pptx, s, p.techStack, {
      x: 7.12,
      y: 2.26,
      chipH: 0.38,
      maxPerRow: 4,
    });

    s.addText(DATA.uiLabels.projectContribLabel, {
      x: 7.12,
      y: 3.28,
      w: 5.5,
      h: 0.28,
      fontFace: FONT.MONO,
      fontSize: 9,
      bold: true,
      color: C.FOREST,
      margin: 0,
    });

    s.addText(
      buildRichBullets(p.highlights, {
        strongColor: C.INK,
        mutedColor: C.INK_MUTED,
        fontSize: 11.2,
        spaceAfter: 9,
      }),
      { x: 7.12, y: 3.64, w: 5.52, h: 2.38, valign: 'top', margin: 0 }
    );

    // Light Sage-Ivory Architecture Flow Box with Copper Left Strip
    s.addShape(pptx.ShapeType.roundRect, {
      x: 7.12,
      y: 6.12,
      w: 5.52,
      h: 0.98,
      rectRadius: 0.05,
      fill: { color: C.SURFACE_SAGE },
      line: { color: C.PINE, width: 1.2 },
    });
    s.addShape(pptx.ShapeType.rect, {
      x: 7.12,
      y: 6.12,
      w: 0.08,
      h: 0.98,
      fill: { color: C.COPPER },
      line: { color: C.COPPER, width: 0 },
    });

    s.addText(p.architectureLabel, {
      x: 7.32,
      y: 6.2,
      w: 5.15,
      h: 0.24,
      fontFace: FONT.MONO,
      fontSize: 8,
      bold: true,
      color: C.COPPER_TEXT,
      margin: 0,
    });

    s.addText(p.architectureNote, {
      x: 7.32,
      y: 6.46,
      w: 5.15,
      h: 0.54,
      fontFace: FONT.MONO,
      fontSize: 8.8,
      bold: true,
      color: C.FOREST,
      valign: 'top',
      margin: 0,
    });
  }

  // =========================================================================
  // SLIDE 11 — BAGIAN 5: ACHIEVEMENT & NON-FORMAL TRAINING (Light)
  // =========================================================================
  {
    const s = pptx.addSlide();
    setupSlideChrome(pptx, s, {
      activeNavId: 'achievements',
      sectionTag: DATA.uiLabels.achievementsSectionTag,
    });

    s.addText(DATA.uiLabels.achievementsHeading, {
      x: 0.68,
      y: 0.8,
      w: 12.0,
      h: 0.82,
      fontFace: FONT.DISPLAY,
      fontSize: 42,
      color: C.FOREST,
      margin: 0,
    });

    for (let idx = 0; idx < DATA.achievementsAndTraining.length; idx++) {
      const item = DATA.achievementsAndTraining[idx];
      const cardX = idx === 0 ? 0.68 : 6.82;
      const cardW = 5.85;

      s.addShape(pptx.ShapeType.roundRect, {
        x: cardX,
        y: 1.72,
        w: cardW,
        h: 5.38,
        rectRadius: 0.05,
        fill: { color: C.SURFACE, transparency: 10 },
        line: { color: idx === 0 ? C.COPPER : C.FOREST, width: 1.4 },
      });

      const orgLogo = await renderAssetToBase64(item.organizerLogo, 0.78, 0.78, 'contain');
      s.addImage({ data: orgLogo, x: cardX + 0.22, y: 1.88, w: 0.78, h: 0.78 });

      s.addShape(pptx.ShapeType.roundRect, {
        x: cardX + 1.12,
        y: 1.88,
        w: cardW - 1.34,
        h: 0.3,
        rectRadius: 0.06,
        fill: { color: C.SURFACE_SAGE },
        line: { color: C.PINE, width: 1 },
      });
      s.addText(`${item.roleOrBadge}  •  ${item.period}`, {
        x: cardX + 1.2,
        y: 1.88,
        w: cardW - 1.5,
        h: 0.3,
        valign: 'middle',
        fontFace: FONT.MONO,
        fontSize: 8.1,
        bold: true,
        color: C.COPPER_TEXT,
        margin: 0,
      });

      s.addText(item.program, {
        x: cardX + 1.12,
        y: 2.24,
        w: cardW - 1.34,
        h: 0.34,
        fontFace: FONT.SANS,
        fontSize: 12.2,
        bold: true,
        color: C.INK,
        margin: 0,
      });

      s.addText(item.organizer, {
        x: cardX + 1.12,
        y: 2.56,
        w: cardW - 1.34,
        h: 0.24,
        fontFace: FONT.SANS,
        fontSize: 9.5,
        color: C.INK_MUTED,
        margin: 0,
      });

      s.addText(
        buildRichBullets(item.highlights, {
          strongColor: C.INK,
          mutedColor: C.INK_MUTED,
          fontSize: 10.2,
          spaceAfter: 6,
        }),
        { x: cardX + 0.22, y: 2.92, w: cardW - 0.44, h: 1.45, valign: 'top', margin: 0 }
      );

      await addTechBadgeRow(pptx, s, item.techStack, {
        x: cardX + 0.22,
        y: 4.44,
        chipH: 0.34,
        maxPerRow: 5,
      });

      if (item.documentation.length === 1) {
        await addFramedPhoto(pptx, s, item.documentation[0], {
          x: cardX + 0.22,
          y: 4.92,
          w: cardW - 0.44,
          h: 2.0,
        });
      } else {
        await addFramedPhoto(pptx, s, item.documentation[0], {
          x: cardX + 0.22,
          y: 4.92,
          w: 2.55,
          h: 2.0,
        });
        await addFramedPhoto(pptx, s, item.documentation[1], {
          x: cardX + 2.9,
          y: 4.92,
          w: 2.73,
          h: 2.0,
        });
      }
    }
  }

  // =========================================================================
  // SLIDE 12 — BAGIAN 6.1: OFFICIAL CERTIFICATIONS (Light Bordered Cards!)
  // =========================================================================
  {
    const s = pptx.addSlide();
    setupSlideChrome(pptx, s, {
      activeNavId: 'certifications',
      sectionTag: DATA.uiLabels.certsSectionTag,
    });

    s.addText(DATA.uiLabels.certsHeading, {
      x: 0.68,
      y: 0.8,
      w: 12.0,
      h: 0.82,
      fontFace: FONT.DISPLAY,
      fontSize: 42,
      color: C.FOREST,
      margin: 0,
    });

    for (let idx = 0; idx < DATA.certifications.length; idx++) {
      const cert = DATA.certifications[idx];
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cardW = 5.88;
      const cardH = 2.58;
      const cardX = 0.68 + col * (cardW + 0.22);
      const cardY = 1.72 + row * (cardH + 0.22);

      // Light Ivory Card with Crisp Border (NO dark card!)
      s.addShape(pptx.ShapeType.roundRect, {
        x: cardX,
        y: cardY,
        w: cardW,
        h: cardH,
        rectRadius: 0.05,
        fill: { color: C.SURFACE, transparency: 8 },
        line: { color: idx === 0 ? C.COPPER : C.BORDER_STRONG, width: 1.4 },
      });

      await addFramedPhoto(pptx, s, cert.certificateImage, {
        x: cardX + 0.16,
        y: cardY + 0.16,
        w: 2.45,
        h: cardH - 0.32,
      });

      const issLogo = await renderAssetToBase64(cert.issuerLogo, 0.42, 0.42, 'contain');
      s.addImage({ data: issLogo, x: cardX + 2.78, y: cardY + 0.18, w: 0.42, h: 0.42 });

      s.addText(cert.date.toUpperCase(), {
        x: cardX + 3.28,
        y: cardY + 0.24,
        w: 2.4,
        h: 0.28,
        fontFace: FONT.MONO,
        fontSize: 8.5,
        bold: true,
        color: C.COPPER_TEXT,
        margin: 0,
      });

      s.addText(cert.title, {
        x: cardX + 2.78,
        y: cardY + 0.68,
        w: 2.94,
        h: 0.56,
        fontFace: FONT.SANS,
        fontSize: 12.2,
        bold: true,
        color: C.INK,
        valign: 'top',
        margin: 0,
      });

      s.addText(cert.issuer, {
        x: cardX + 2.78,
        y: cardY + 1.28,
        w: 2.94,
        h: 0.44,
        fontFace: FONT.SANS,
        fontSize: 9.2,
        color: C.INK_MUTED,
        valign: 'top',
        margin: 0,
      });

      // Mini bordered tech icons
      for (let t = 0; t < Math.min(4, cert.techStack.length); t++) {
        const tk = TECH_LOGOS[cert.techStack[t]];
        if (!tk) continue;
        s.addShape(pptx.ShapeType.roundRect, {
          x: cardX + 2.78 + t * 0.4,
          y: cardY + 1.78,
          w: 0.34,
          h: 0.34,
          rectRadius: 0.06,
          fill: { color: C.CANVAS },
          line: { color: C.BORDER, width: 0.75 },
        });
        const tIcon = await renderAssetToBase64(tk.logo, 0.24, 0.24, 'contain');
        s.addImage({ data: tIcon, x: cardX + 2.83 + t * 0.4, y: cardY + 1.83, w: 0.24, h: 0.24 });
      }

      s.addText(`${cert.verifyLabel} ->`, {
        x: cardX + 2.78,
        y: cardY + 2.18,
        w: 2.5,
        h: 0.28,
        fontFace: FONT.MONO,
        fontSize: 8.5,
        bold: true,
        underline: { style: 'sng', color: C.COPPER },
        color: C.FOREST,
        hyperlink: { url: cert.verifyUrl.startsWith('http') ? cert.verifyUrl : DATA.profile.contacts.linkedinUrl },
        margin: 0,
      });
    }
  }

  // =========================================================================
  // SLIDE 13 — BAGIAN 6.2: THANK YOU / LET'S WORK TOGETHER (100% Light!)
  // =========================================================================
  {
    const s = pptx.addSlide();
    setupSlideChrome(pptx, s, { headerKicker: DATA.uiLabels.coverKicker });

    s.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 1.32,
      w: 13.333,
      h: 3.3,
      fill: { color: C.SURFACE_TINT, transparency: 25 },
      line: { color: C.BORDER, width: 0.75 },
    });

    s.addText(DATA.closing.giantTitle, {
      x: 0.35,
      y: 1.28,
      w: 12.63,
      h: 3.35,
      align: 'center',
      valign: 'middle',
      fontFace: FONT.DISPLAY,
      fontSize: 138,
      charSpacing: 5,
      color: C.FOREST,
      margin: 0,
    });

    const closePortrait = await renderAssetToBase64(DATA.closing.cutoutPortrait.src, 3.7, 5.15, 'cutout');
    s.addImage({
      data: closePortrait,
      x: 4.82,
      y: 7.5 - 5.15,
      w: 3.7,
      h: 5.15,
    });

    s.addText(DATA.uiLabels.closingConnectLabel, {
      x: 0.68,
      y: 4.95,
      w: 4.0,
      h: 0.28,
      fontFace: FONT.MONO,
      fontSize: 9,
      bold: true,
      color: C.COPPER_TEXT,
      margin: 0,
    });

    const footerContacts = [
      { prefix: 'IN //', text: `linkedin.com/in/${DATA.profile.contacts.linkedinLabel}`, url: DATA.profile.contacts.linkedinUrl },
      { prefix: 'EM //', text: DATA.profile.contacts.email, url: `mailto:${DATA.profile.contacts.email}` },
      { prefix: 'GH //', text: `github.com/${DATA.profile.contacts.githubLabel}`, url: DATA.profile.contacts.githubUrl },
      { prefix: 'WA //', text: DATA.profile.contacts.phone, url: DATA.profile.contacts.whatsappUrl },
    ];

    footerContacts.forEach((fc, idx) => {
      const fy = 5.32 + idx * 0.42;
      s.addText(fc.prefix, {
        x: 0.68,
        y: fy,
        w: 0.62,
        h: 0.34,
        valign: 'middle',
        fontFace: FONT.MONO,
        fontSize: 9.5,
        bold: true,
        color: C.COPPER_TEXT,
        margin: 0,
      });
      s.addText(fc.text, {
        x: 1.32,
        y: fy,
        w: 3.6,
        h: 0.34,
        valign: 'middle',
        fontFace: FONT.SANS,
        fontSize: 10.5,
        bold: true,
        underline: { style: 'sng', color: C.COPPER },
        color: C.INK,
        hyperlink: { url: fc.url },
        margin: 0,
      });
    });

    s.addText(DATA.closing.ctaHeadline, {
      x: 8.55,
      y: 4.98,
      w: 4.1,
      h: 1.25,
      align: 'right',
      fontFace: FONT.DISPLAY,
      fontSize: 38,
      lineSpacingMultiple: 0.95,
      color: C.FOREST,
      margin: 0,
    });

    s.addText(
      parseRichBold(DATA.closing.ctaSubtext, {
        strongColor: C.INK,
        mutedColor: C.INK_MUTED,
        fontSize: 9.5,
      }),
      {
        x: 8.35,
        y: 6.28,
        w: 4.3,
        h: 0.8,
        align: 'right',
        valign: 'top',
        margin: 0,
      }
    );
  }

  await pptx.writeFile({ fileName: OUTPUT_FILE });
  const stat = fs.statSync(OUTPUT_FILE);
  console.log(`SUCCESS: Generated 13-slide light deck (${LANG.toUpperCase()}) -> ${OUTPUT_FILE} (${Math.round(stat.size / 1024)} KB)`);
}

generatePortfolioDeck().catch((err) => {
  console.error('PPTX Generation failed:', err);
  process.exit(1);
});

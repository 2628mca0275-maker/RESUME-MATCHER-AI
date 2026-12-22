"""
Generate MSE-1 Evaluation Presentation for:
Personalized Career Mentor AI with Skill Gap Analysis

Format matches exact structure, light theme, logos, and metrics of:
MSE-1 Project Eval Metrics (1).pdf
"""

import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

# ── Color Palette (Professional Light Theme) ────────────────
BG_WHITE         = RGBColor(255, 255, 255)
CARD_BG_WHITE    = RGBColor(255, 255, 255)
CARD_BG_SOFT     = RGBColor(248, 250, 252)   # #F8FAFC
CARD_BG_BLUE     = RGBColor(239, 246, 255)   # #EFF6FF
CARD_BG_EMERALD  = RGBColor(236, 253, 245)   # #ECFDF5
CARD_BG_AMBER    = RGBColor(255, 251, 235)   # #FFFBEB
CARD_BG_PURPLE   = RGBColor(245, 243, 255)   # #F5F3FF

BORDER_LIGHT     = RGBColor(226, 232, 240)   # #E2E8F0
BORDER_BLUE      = RGBColor(191, 219, 254)   # #BFDBFE
BORDER_EMERALD   = RGBColor(167, 243, 208)   # #A7F3D0
BORDER_AMBER     = RGBColor(253, 230, 138)   # #FDE68A
BORDER_PURPLE    = RGBColor(221, 214, 254)   # #DDD6FE

TEXT_TITLE       = RGBColor(15, 23, 42)      # #0F172A deep navy
TEXT_PRIMARY     = RGBColor(30, 41, 59)      # #1E293B
TEXT_SECONDARY   = RGBColor(51, 65, 85)      # #334155
TEXT_MUTED       = RGBColor(100, 116, 139)   # #64748B
TEXT_WHITE       = RGBColor(255, 255, 255)

PRIMARY_BLUE     = RGBColor(29, 78, 216)     # #1D4ED8
ROYAL_BLUE       = RGBColor(37, 99, 235)     # #2563EB
TEAL_CYAN        = RGBColor(14, 116, 144)    # #0E7490
EMERALD_GREEN    = RGBColor(5, 150, 105)     # #059669
AMBER_ORANGE     = RGBColor(217, 119, 6)     # #D97706
PURPLE_ACCENT    = RGBColor(109, 40, 217)    # #6D28D9
NAVY_HEADER      = RGBColor(15, 23, 42)      # #0F172A

# File paths
PROJ_DIR = os.path.dirname(os.path.abspath(__file__))
KIET_LOGO = os.path.join(PROJ_DIR, "ppt_assets", "kiet_logo_header.png")
SMARTBRIDGE_LOGO = os.path.join(PROJ_DIR, "ppt_assets", "smartbridge_logo_header.png")
OUTPUT_PPTX = os.path.join(PROJ_DIR, "Personalized_Career_Mentor_AI_MSE1_Official.pptx")


# ── Core Helpers ─────────────────────────────────────────────

def set_slide_bg_white(slide):
    """Ensure white background."""
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = BG_WHITE


def add_header(slide, metric_title=None, subtitle="Personalized Career Mentor AI with Skill Gap Analysis"):
    """
    Standard header on every content slide:
    - KIET logo on top left
    - SmartBridge logo on top right
    - Metric pill / title in center
    - Subtle dividing line below
    """
    # KIET Logo (Top Left)
    if os.path.exists(KIET_LOGO):
        slide.shapes.add_picture(KIET_LOGO, Inches(0.5), Inches(0.18), width=Inches(2.15), height=Inches(0.64))
    
    # SmartBridge Logo (Top Right)
    if os.path.exists(SMARTBRIDGE_LOGO):
        slide.shapes.add_picture(SMARTBRIDGE_LOGO, Inches(10.55), Inches(0.18), width=Inches(2.28), height=Inches(0.60))

    # Center Metric Badge & Subtitle
    if metric_title:
        # Metric Badge Pill
        badge_w = Inches(4.8)
        badge_h = Inches(0.38)
        badge_x = Inches(4.26)
        badge_y = Inches(0.16)
        pill = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, badge_x, badge_y, badge_w, badge_h)
        pill.fill.solid()
        pill.fill.fore_color.rgb = NAVY_HEADER
        pill.line.fill.background()
        tf = pill.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = metric_title.upper()
        p.font.size = Pt(11)
        p.font.bold = True
        p.font.color.rgb = TEXT_WHITE
        p.alignment = PP_ALIGN.CENTER
        
        # Subtitle below pill
        sub_box = slide.shapes.add_textbox(Inches(3.2), Inches(0.56), Inches(6.9), Inches(0.3))
        stf = sub_box.text_frame
        stf.word_wrap = True
        sp = stf.paragraphs[0]
        sp.text = subtitle
        sp.font.size = Pt(9.5)
        sp.font.bold = True
        sp.font.color.rgb = PRIMARY_BLUE
        sp.alignment = PP_ALIGN.CENTER

    # Thin Divider Line
    line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.5), Inches(0.92), Inches(12.333), Pt(1.5))
    line.fill.solid()
    line.fill.fore_color.rgb = BORDER_LIGHT
    line.line.fill.background()


def add_footer(slide, tagline="Understand Needs | Define Requirements | Build for Real Impact"):
    """Standard footer at bottom of slide."""
    # Line
    line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.5), Inches(7.06), Inches(12.333), Pt(1))
    line.fill.solid()
    line.fill.fore_color.rgb = BORDER_LIGHT
    line.line.fill.background()
    
    # Left Tagline
    tx_box = slide.shapes.add_textbox(Inches(0.5), Inches(7.10), Inches(7.5), Inches(0.3))
    tf = tx_box.text_frame
    p = tf.paragraphs[0]
    p.text = tagline
    p.font.size = Pt(9)
    p.font.bold = True
    p.font.color.rgb = PRIMARY_BLUE
    
    # Right text
    rt_box = slide.shapes.add_textbox(Inches(8.5), Inches(7.10), Inches(4.333), Inches(0.3))
    rtf = rt_box.text_frame
    rp = rtf.paragraphs[0]
    rp.text = "KIET Group of Institutions | MCA Batch 2024-26"
    rp.font.size = Pt(8.5)
    rp.font.color.rgb = TEXT_MUTED
    rp.alignment = PP_ALIGN.RIGHT


def add_slide_heading(slide, title, subtitle=None):
    """Creates the standard slide heading below the top header bar."""
    box = slide.shapes.add_textbox(Inches(0.5), Inches(1.02), Inches(12.333), Inches(0.72))
    tf = box.text_frame
    tf.word_wrap = True
    tf.margin_left = Inches(0)
    tf.margin_top = Inches(0)
    
    p = tf.paragraphs[0]
    p.text = title
    p.font.size = Pt(19)
    p.font.bold = True
    p.font.color.rgb = TEXT_TITLE
    
    if subtitle:
        p2 = tf.add_paragraph()
        p2.text = subtitle
        p2.font.size = Pt(11)
        p2.font.color.rgb = TEXT_MUTED
        p2.space_before = Pt(2)


def add_card(slide, left, top, width, height, bg_color=CARD_BG_SOFT, border_color=BORDER_LIGHT):
    """Adds a rounded rectangle card for grouping content."""
    card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
    card.fill.solid()
    card.fill.fore_color.rgb = bg_color
    card.line.color.rgb = border_color
    card.line.width = Pt(1)
    return card


def add_pill(slide, left, top, width, height, text, bg_color=NAVY_HEADER, text_color=TEXT_WHITE, font_size=10):
    """Adds a small pill badge."""
    pill = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
    pill.fill.solid()
    pill.fill.fore_color.rgb = bg_color
    pill.line.fill.background()
    tf = pill.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = text
    p.font.size = Pt(font_size)
    p.font.bold = True
    p.font.color.rgb = text_color
    p.alignment = PP_ALIGN.CENTER
    return pill


# ═════════════════════════════════════════════════════════════
# SLIDE 1: Title Slide (AI Fundamentals & Python Programming)
# ═════════════════════════════════════════════════════════════

def build_slide_1(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg_white(slide)

    # Top Logos
    if os.path.exists(KIET_LOGO):
        slide.shapes.add_picture(KIET_LOGO, Inches(0.6), Inches(0.25), width=Inches(2.4), height=Inches(0.72))
    if os.path.exists(SMARTBRIDGE_LOGO):
        slide.shapes.add_picture(SMARTBRIDGE_LOGO, Inches(10.2), Inches(0.25), width=Inches(2.55), height=Inches(0.68))

    # Center Program Header
    prog_box = slide.shapes.add_textbox(Inches(3.3), Inches(0.26), Inches(6.7), Inches(0.6))
    ptf = prog_box.text_frame
    ptf.word_wrap = True
    pp = ptf.paragraphs[0]
    pp.text = "AI Fundamentals & Python Programming"
    pp.font.size = Pt(14)
    pp.font.bold = True
    pp.font.color.rgb = PRIMARY_BLUE
    pp.alignment = PP_ALIGN.CENTER
    
    pp2 = ptf.add_paragraph()
    pp2.text = "Learn  |  Build  |  Innovate   •   Let's Bridge the Gap"
    pp2.font.size = Pt(10)
    pp2.font.color.rgb = TEXT_MUTED
    pp2.alignment = PP_ALIGN.CENTER

    # Thin line
    line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.6), Inches(1.1), Inches(12.133), Pt(1.5))
    line.fill.solid()
    line.fill.fore_color.rgb = BORDER_LIGHT
    line.line.fill.background()

    # Evaluation Pill Badge
    eval_pill = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(4.7), Inches(1.28), Inches(3.9), Inches(0.42))
    eval_pill.fill.solid()
    eval_pill.fill.fore_color.rgb = NAVY_HEADER
    eval_pill.line.fill.background()
    ep = eval_pill.text_frame.paragraphs[0]
    ep.text = "MSE-1  PROJECT-BASED LEARNING"
    ep.font.size = Pt(12)
    ep.font.bold = True
    ep.font.color.rgb = TEXT_WHITE
    ep.alignment = PP_ALIGN.CENTER

    # Project Title
    t_box = slide.shapes.add_textbox(Inches(0.6), Inches(1.82), Inches(12.133), Inches(0.95))
    ttf = t_box.text_frame
    ttf.word_wrap = True
    tp = ttf.paragraphs[0]
    tp.text = "Personalized Career Mentor AI with Skill Gap Analysis"
    tp.font.size = Pt(26)
    tp.font.bold = True
    tp.font.color.rgb = TEXT_TITLE
    tp.alignment = PP_ALIGN.CENTER

    tp2 = ttf.add_paragraph()
    tp2.text = "Smart Resume Benchmarking  |  Targeted Skill Gap Detection  |  Personalized Learning Roadmaps"
    tp2.font.size = Pt(13)
    tp2.font.bold = True
    tp2.font.color.rgb = ROYAL_BLUE
    tp2.alignment = PP_ALIGN.CENTER
    tp2.space_before = Pt(4)

    # Two Cards: Problem Context & Our Goal
    # Card 1: Problem Context
    add_card(slide, Inches(0.8), Inches(2.95), Inches(5.65), Inches(2.05), bg_color=CARD_BG_SOFT, border_color=BORDER_LIGHT)
    c1_hdr = slide.shapes.add_textbox(Inches(1.0), Inches(3.05), Inches(5.25), Inches(0.35))
    c1_p = c1_hdr.text_frame.paragraphs[0]
    c1_p.text = "📌  Problem Context"
    c1_p.font.size = Pt(14)
    c1_p.font.bold = True
    c1_p.font.color.rgb = NAVY_HEADER
    
    c1_body = slide.shapes.add_textbox(Inches(1.0), Inches(3.45), Inches(5.25), Inches(1.4))
    c1_btf = c1_body.text_frame
    c1_btf.word_wrap = True
    c1_bp = c1_btf.paragraphs[0]
    c1_bp.text = (
        "College students and fresh graduates apply to dozens of tech jobs but rarely get interview calls. "
        "Over 75% of resumes are filtered out by ATS scanners before reaching recruiters because keywords "
        "and specific technical skills fail to match the job description. Students lack clear visibility "
        "into what skills they truly lack and have no targeted remediation guidance."
    )
    c1_bp.font.size = Pt(10.5)
    c1_bp.font.color.rgb = TEXT_SECONDARY

    # Card 2: Our Goal
    add_card(slide, Inches(6.88), Inches(2.95), Inches(5.65), Inches(2.05), bg_color=CARD_BG_BLUE, border_color=BORDER_BLUE)
    c2_hdr = slide.shapes.add_textbox(Inches(7.08), Inches(3.05), Inches(5.25), Inches(0.35))
    c2_p = c2_hdr.text_frame.paragraphs[0]
    c2_p.text = "🎯  Our Goal"
    c2_p.font.size = Pt(14)
    c2_p.font.bold = True
    c2_p.font.color.rgb = PRIMARY_BLUE
    
    c2_body = slide.shapes.add_textbox(Inches(7.08), Inches(3.45), Inches(5.25), Inches(1.4))
    c2_btf = c2_body.text_frame
    c2_btf.word_wrap = True
    c2_bp = c2_btf.paragraphs[0]
    c2_bp.text = (
        "Build an intelligent AI-powered Career Mentor platform that parses resumes, analyzes semantic alignment "
        "against target job descriptions in real time, computes an accurate match score, pinpoints missing critical "
        "skills, and automatically generates personalized learning roadmaps with curated resources to help candidates "
        "confidently qualify and get hired."
    )
    c2_bp.font.size = Pt(10.5)
    c2_bp.font.color.rgb = TEXT_SECONDARY

    # Team Section Heading
    team_lbl = slide.shapes.add_textbox(Inches(0.8), Inches(5.15), Inches(11.733), Inches(0.35))
    tlp = team_lbl.text_frame.paragraphs[0]
    tlp.text = "👥  PROJECT TEAM MEMBERS  |  Department of Computer Applications"
    tlp.font.size = Pt(12)
    tlp.font.bold = True
    tlp.font.color.rgb = NAVY_HEADER

    # 4 Team Members Cards (Explicitly requested roll numbers)
    team = [
        {"name": "Jatin Jangid", "roll": "2228mca0068", "role": "Full-Stack & AI Integration"},
        {"name": "Nitin", "roll": "2628mca0275", "role": "Backend API & NLP Processing"},
        {"name": "Naina", "roll": "2628mca0003", "role": "Frontend UI & Extension Design"},
        {"name": "Ilma", "roll": "2628mca0146", "role": "Model Evaluation & Testing"}
    ]
    card_w = Inches(2.76)
    spacing = Inches(0.23)
    start_x = Inches(0.8)
    
    for i, m in enumerate(team):
        cx = start_x + i * (card_w + spacing)
        cy = Inches(5.52)
        add_card(slide, cx, cy, card_w, Inches(1.35), bg_color=CARD_BG_SOFT, border_color=BORDER_LIGHT)
        
        # Pill for member index
        add_pill(slide, cx + Inches(0.12), cy + Inches(0.12), Inches(0.65), Inches(0.26), f"0{i+1}", bg_color=PRIMARY_BLUE, text_color=TEXT_WHITE, font_size=9)
        
        tbox = slide.shapes.add_textbox(cx + Inches(0.82), cy + Inches(0.08), card_w - Inches(0.92), Inches(1.15))
        ttf = tbox.text_frame
        ttf.word_wrap = True
        ttf.margin_left = Inches(0)
        ttf.margin_top = Inches(0)
        
        p1 = ttf.paragraphs[0]
        p1.text = m["name"]
        p1.font.size = Pt(12)
        p1.font.bold = True
        p1.font.color.rgb = TEXT_TITLE
        
        p2 = ttf.add_paragraph()
        p2.text = f"Roll No: {m['roll']}"
        p2.font.size = Pt(10)
        p2.font.bold = True
        p2.font.color.rgb = ROYAL_BLUE
        
        p3 = ttf.add_paragraph()
        p3.text = m["role"]
        p3.font.size = Pt(9)
        p3.font.color.rgb = TEXT_MUTED

    # Bottom Tagline
    add_footer(slide, tagline="Small Steps  |  Consistent Effort  |  A Successful Career Tomorrow")


# ═════════════════════════════════════════════════════════════
# SLIDE 2: Metric 1 | Innovation & Problem Solving - Empathise & Discover
# ═════════════════════════════════════════════════════════════

def build_slide_2(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg_white(slide)
    add_header(slide, metric_title="Metric 1 | Innovation & Problem Solving")
    add_slide_heading(
        slide,
        "Empathise & Discover: Understanding the Job Seeker",
        "Investigating student challenges before designing the solution"
    )

    # Lead Quote Callout
    quote_card = add_card(slide, Inches(0.5), Inches(1.82), Inches(12.333), Inches(0.62), bg_color=CARD_BG_BLUE, border_color=BORDER_BLUE)
    q_box = slide.shapes.add_textbox(Inches(0.7), Inches(1.86), Inches(11.9), Inches(0.5))
    q_tf = q_box.text_frame
    q_tf.word_wrap = True
    qp = q_tf.paragraphs[0]
    qp.text = "“Before building the solution, we first understood the students and job seekers facing continuous ATS rejections.”"
    qp.font.size = Pt(12)
    qp.font.bold = True
    qp.font.color.rgb = PRIMARY_BLUE

    # Left Column: Research & User Voice (Width 4.4")
    add_card(slide, Inches(0.5), Inches(2.56), Inches(4.3), Inches(4.35), bg_color=CARD_BG_SOFT, border_color=BORDER_LIGHT)
    
    r_hdr = slide.shapes.add_textbox(Inches(0.7), Inches(2.68), Inches(3.9), Inches(0.35))
    rp = r_hdr.text_frame.paragraphs[0]
    rp.text = "🔍  Our Primary Research"
    rp.font.size = Pt(13)
    rp.font.bold = True
    rp.font.color.rgb = NAVY_HEADER

    # Stat Badges
    add_pill(slide, Inches(0.7), Inches(3.08), Inches(3.9), Inches(0.36), "Users Interacted With: 25+ Students & Freshers", bg_color=NAVY_HEADER, font_size=10)

    # Direct User Quotes
    quotes = [
        "“I applied to 50+ companies on LinkedIn and got 0 responses, with no idea why my resume was rejected.”",
        "“Job descriptions ask for 15+ tech skills. I don't know which ones I truly lack vs which are secondary.”",
        "“Free online scanners only count basic keywords and give contradictory, unhelpful scores.”",
        "“I spend hours watching random tutorials instead of learning what companies actually ask for.”"
    ]
    
    qy = Inches(3.56)
    for q in quotes:
        qb = slide.shapes.add_textbox(Inches(0.7), qy, Inches(3.9), Inches(0.7))
        qtf = qb.text_frame
        qtf.word_wrap = True
        qtf.margin_top = Inches(0)
        qtf.margin_left = Inches(0)
        p = qtf.paragraphs[0]
        p.text = q
        p.font.size = Pt(9.5)
        p.font.color.rgb = TEXT_SECONDARY
        qy += Inches(0.75)

    # Right Column: What We Discovered (4 Cards 2x2) + Key Insight
    right_x = Inches(5.0)
    
    # 4 Pain Point Cards
    pain_points = [
        {
            "num": "01",
            "title": "ATS Black Box Rejections",
            "desc": "Over 75% of resumes are discarded by automated Applicant Tracking Systems due to formatting issues or missing high-priority role keywords.",
            "bg": CARD_BG_SOFT, "border": BORDER_LIGHT, "color": NAVY_HEADER
        },
        {
            "num": "02",
            "title": "Unclear Skill Gaps",
            "desc": "Candidates possess core fundamentals (Python, SQL) but lack modern enterprise tools (FastAPI, Docker, CI/CD) without realizing the gap.",
            "bg": CARD_BG_SOFT, "border": BORDER_LIGHT, "color": NAVY_HEADER
        },
        {
            "num": "03",
            "title": "Tutorial Hell & Overload",
            "desc": "Endless YouTube videos and courses cause decision paralysis. Students lack a sequenced, time-bound roadmap tailored to specific targets.",
            "bg": CARD_BG_SOFT, "border": BORDER_LIGHT, "color": NAVY_HEADER
        },
        {
            "num": "04",
            "title": "Zero Actionable Feedback",
            "desc": "Standard automated rejection emails provide no diagnostic critique, leaving students repeatedly submitting deficient resumes.",
            "bg": CARD_BG_SOFT, "border": BORDER_LIGHT, "color": NAVY_HEADER
        }
    ]

    card_w = Inches(3.85)
    card_h = Inches(1.32)
    
    coords = [
        (right_x, Inches(2.56)),
        (right_x + Inches(4.0), Inches(2.56)),
        (right_x, Inches(4.00)),
        (right_x + Inches(4.0), Inches(4.00))
    ]

    for i, p in enumerate(pain_points):
        cx, cy = coords[i]
        add_card(slide, cx, cy, card_w, card_h, bg_color=p["bg"], border_color=p["border"])
        add_pill(slide, cx + Inches(0.12), cy + Inches(0.12), Inches(0.55), Inches(0.26), p["num"], bg_color=PRIMARY_BLUE, font_size=9)
        
        tb = slide.shapes.add_textbox(cx + Inches(0.75), cy + Inches(0.08), card_w - Inches(0.85), card_h - Inches(0.15))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_top = Inches(0)
        tf.margin_left = Inches(0)
        
        p1 = tf.paragraphs[0]
        p1.text = p["title"]
        p1.font.size = Pt(11)
        p1.font.bold = True
        p1.font.color.rgb = p["color"]
        
        p2 = tf.add_paragraph()
        p2.text = p["desc"]
        p2.font.size = Pt(9)
        p2.font.color.rgb = TEXT_SECONDARY
        p2.space_before = Pt(2)

    # Key Insight Banner
    add_card(slide, right_x, Inches(5.44), Inches(7.85), Inches(0.82), bg_color=CARD_BG_EMERALD, border_color=BORDER_EMERALD)
    ins_box = slide.shapes.add_textbox(right_x + Inches(0.18), Inches(5.48), Inches(7.5), Inches(0.72))
    itf = ins_box.text_frame
    itf.word_wrap = True
    itf.margin_top = Inches(0)
    itf.margin_left = Inches(0)
    
    ip1 = itf.paragraphs[0]
    ip1.text = "💡  Key Insight: Students don't need another generic resume template — they need an intelligent career mentor that isolates skill gaps and guides their preparation."
    ip1.font.size = Pt(10.5)
    ip1.font.bold = True
    ip1.font.color.rgb = EMERALD_GREEN

    # Evidence Pill
    add_pill(slide, right_x, Inches(6.38), Inches(7.85), Inches(0.38), "Evidence to Show:  Student Interview Records  |  Empathy Map  |  ATS Rejection Audit Data", bg_color=NAVY_HEADER, text_color=TEXT_WHITE, font_size=10)

    add_footer(slide, tagline="Discover Needs  |  Empathise Deeply  |  Build for Real Impact")


# ═════════════════════════════════════════════════════════════
# SLIDE 3: Metric 2 | Problem Statement - Define the Problem (5W)
# ═════════════════════════════════════════════════════════════

def build_slide_3(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg_white(slide)
    add_header(slide, metric_title="Metric 2 | Problem Statement | Define the Problem")
    add_slide_heading(
        slide,
        "Define the Problem: From User Insights to a Clear Problem Statement",
        "Structuring research findings using the 5W Problem Definition Framework"
    )

    # 5W Framework Cards (Row of 5 Cards)
    five_w = [
        {"w": "WHO?", "title": "Target Users", "desc": "MCA/B.Tech students, freshers & early-career switchers seeking technical jobs.", "pill": PRIMARY_BLUE},
        {"w": "WHAT?", "title": "Core Struggle", "desc": "Severe resume rejections, unknown skill mismatches, lack of ATS keyword alignment.", "pill": ROYAL_BLUE},
        {"w": "WHERE?", "title": "Job Context", "desc": "LinkedIn, Naukri, Indeed, campus drives & company career ATS portals.", "pill": TEAL_CYAN},
        {"w": "WHEN?", "title": "Critical Timing", "desc": "During campus placements, internship hunting, and job application cycles.", "pill": PURPLE_ACCENT},
        {"w": "WHY?", "title": "Root Cause", "desc": "Existing tools offer shallow keyword counts without semantic NLP or personalized roadmaps.", "pill": NAVY_HEADER}
    ]

    card_w = Inches(2.32)
    spacing = Inches(0.18)
    start_x = Inches(0.5)
    
    for i, item in enumerate(five_w):
        cx = start_x + i * (card_w + spacing)
        cy = Inches(1.85)
        add_card(slide, cx, cy, card_w, Inches(2.32), bg_color=CARD_BG_SOFT, border_color=BORDER_LIGHT)
        
        # Pill
        add_pill(slide, cx + Inches(0.12), cy + Inches(0.12), card_w - Inches(0.24), Inches(0.32), item["w"], bg_color=item["pill"], font_size=11)
        
        tb = slide.shapes.add_textbox(cx + Inches(0.14), cy + Inches(0.52), card_w - Inches(0.28), Inches(1.7))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_top = Inches(0)
        tf.margin_left = Inches(0)
        
        p1 = tf.paragraphs[0]
        p1.text = item["title"]
        p1.font.size = Pt(12)
        p1.font.bold = True
        p1.font.color.rgb = TEXT_TITLE
        p1.space_before = Pt(4)
        
        p2 = tf.add_paragraph()
        p2.text = item["desc"]
        p2.font.size = Pt(9.5)
        p2.font.color.rgb = TEXT_SECONDARY
        p2.space_before = Pt(4)

    # Final Problem Statement (Prominent Highlight Card)
    add_card(slide, Inches(0.5), Inches(4.32), Inches(12.333), Inches(1.85), bg_color=CARD_BG_BLUE, border_color=BORDER_BLUE)
    
    # Label Pill
    add_pill(slide, Inches(0.75), Inches(4.45), Inches(3.2), Inches(0.32), "FINAL PROBLEM STATEMENT", bg_color=PRIMARY_BLUE, font_size=10)
    
    fs_box = slide.shapes.add_textbox(Inches(0.75), Inches(4.85), Inches(11.8), Inches(1.2))
    fstf = fs_box.text_frame
    fstf.word_wrap = True
    fstf.margin_top = Inches(0)
    fstf.margin_left = Inches(0)
    
    fsp = fstf.paragraphs[0]
    fsp.text = (
        "“College students and early-career job seekers struggle to secure interview opportunities "
        "because their resumes frequently fail automated ATS screening and lack alignment with target job descriptions. "
        "Furthermore, they lack an intelligent, automated system that accurately diagnoses specific skill deficiencies "
        "and delivers structured, role-tailored learning roadmaps to bridge those gaps before applying.”"
    )
    fsp.font.size = Pt(13)
    fsp.font.bold = True
    fsp.font.color.rgb = NAVY_HEADER

    # Evidence Pill at Bottom
    add_pill(slide, Inches(0.5), Inches(6.35), Inches(12.333), Inches(0.42), "Evidence to Show:  5W Problem Statement Template  |  Candidate Gap Analysis Survey  |  Placement Cell Insights", bg_color=NAVY_HEADER, text_color=TEXT_WHITE, font_size=10.5)

    add_footer(slide, tagline="Define Clearly  |  Target Specifically  |  Solve Meaningfully")


# ═════════════════════════════════════════════════════════════
# SLIDE 4: Metric 3 | Brainstorm & Prioritize - Solutions
# ═════════════════════════════════════════════════════════════

def build_slide_4(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg_white(slide)
    add_header(slide, metric_title="Metric 3 | Brainstorm & Prioritize")
    add_slide_heading(
        slide,
        "Brainstorm & Prioritize: From Problem to Possible Solutions",
        "We explored multiple solution concepts and prioritized based on user value and technical feasibility"
    )

    # Subtitle callout
    sub_c = slide.shapes.add_textbox(Inches(0.5), Inches(1.76), Inches(12.333), Inches(0.3))
    sp = sub_c.text_frame.paragraphs[0]
    sp.text = "We did NOT jump directly to the final system. We explored 6 distinct product ideas:"
    sp.font.size = Pt(11)
    sp.font.bold = True
    sp.font.color.rgb = PRIMARY_BLUE

    # 6 Ideas Grid (3 cols x 2 rows) - Left Side (Width 7.6")
    ideas = [
        {"id": "01", "name": "Static Keyword Checker", "desc": "Simple regex matching against static keyword lists.", "verdict": "Rejected: Too rigid, misses synonyms", "color": TEXT_MUTED},
        {"id": "02", "name": "General Career Chatbot", "desc": "Broad conversational bot for general placement advice.", "verdict": "Rejected: No resume parsing or gap math", "color": TEXT_MUTED},
        {"id": "03", "name": "Job Aggregator Board", "desc": "Portal consolidating tech internships and openings.", "verdict": "Rejected: Doesn't fix resume readiness", "color": TEXT_MUTED},
        {"id": "04", "name": "Mock Interview Simulator", "desc": "AI asks generic domain interview questions.", "verdict": "Secondary: Good but doesn't fix ATS filter", "color": TEXT_MUTED},
        {"id": "05", "name": "AI Resume Re-writer", "desc": "Auto-generates altered resumes using LLM prompts.", "verdict": "Risk: Hallucinates unverified skills", "color": AMBER_ORANGE},
        {"id": "06", "name": "Career Mentor AI + Gap Analysis", "desc": "Hybrid NLP matching + gap detection + customized learning roadmap.", "verdict": "★ SELECTED SOLUTION", "color": PRIMARY_BLUE, "selected": True}
    ]

    col_w = Inches(2.45)
    spacing_x = Inches(0.15)
    row_h = Inches(1.72)
    start_x = Inches(0.5)

    for idx, idea in enumerate(ideas):
        col = idx % 3
        row = idx // 3
        cx = start_x + col * (col_w + spacing_x)
        cy = Inches(2.10) + row * (row_h + Inches(0.15))
        
        is_sel = idea.get("selected", False)
        bg = CARD_BG_BLUE if is_sel else CARD_BG_SOFT
        border = PRIMARY_BLUE if is_sel else BORDER_LIGHT
        
        add_card(slide, cx, cy, col_w, row_h, bg_color=bg, border_color=border)
        add_pill(slide, cx + Inches(0.1), cy + Inches(0.1), Inches(0.48), Inches(0.26), idea["id"], bg_color=PRIMARY_BLUE if is_sel else NAVY_HEADER, font_size=9)
        
        tb = slide.shapes.add_textbox(cx + Inches(0.65), cy + Inches(0.06), col_w - Inches(0.75), row_h - Inches(0.12))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_top = Inches(0)
        tf.margin_left = Inches(0)
        
        p1 = tf.paragraphs[0]
        p1.text = idea["name"]
        p1.font.size = Pt(10.5)
        p1.font.bold = True
        p1.font.color.rgb = PRIMARY_BLUE if is_sel else TEXT_TITLE
        
        p2 = tf.add_paragraph()
        p2.text = idea["desc"]
        p2.font.size = Pt(8.5)
        p2.font.color.rgb = TEXT_SECONDARY
        p2.space_before = Pt(2)
        
        p3 = tf.add_paragraph()
        p3.text = idea["verdict"]
        p3.font.size = Pt(8.5)
        p3.font.bold = True
        p3.font.color.rgb = idea["color"]
        p3.space_before = Pt(2)

    # Right Column: Prioritization Criteria & Why FitMate/Mentor Won (Width 4.4")
    rx = Inches(8.35)
    add_card(slide, rx, Inches(2.10), Inches(4.48), Inches(4.15), bg_color=CARD_BG_SOFT, border_color=BORDER_LIGHT)
    
    pc_hdr = slide.shapes.add_textbox(rx + Inches(0.2), Inches(2.20), Inches(4.1), Inches(0.32))
    pc_p = pc_hdr.text_frame.paragraphs[0]
    pc_p.text = "⚖️  Prioritization Matrix Criteria"
    pc_p.font.size = Pt(12)
    pc_p.font.bold = True
    pc_p.font.color.rgb = NAVY_HEADER

    criteria = [
        ("User Value (High)", "Directly solves ATS rejections and candidate blind spots"),
        ("Feasibility (High)", "Built with Python, FastAPI, React & Google Gemini LLM"),
        ("Innovation (High)", "Hybrid TF-IDF + Gemini semantic matching & browser ext"),
        ("Impact (High)", "Empowers students with concrete, job-ready roadmaps")
    ]
    
    crit_y = Inches(2.60)
    for c_title, c_desc in criteria:
        add_pill(slide, rx + Inches(0.2), crit_y, Inches(1.85), Inches(0.26), c_title, bg_color=PRIMARY_BLUE, font_size=8.5)
        ctb = slide.shapes.add_textbox(rx + Inches(2.15), crit_y - Inches(0.04), Inches(2.15), Inches(0.42))
        ctf = ctb.text_frame
        ctf.word_wrap = True
        ctf.margin_top = Inches(0)
        ctf.margin_left = Inches(0)
        p = ctf.paragraphs[0]
        p.text = c_desc
        p.font.size = Pt(8.5)
        p.font.color.rgb = TEXT_SECONDARY
        crit_y += Inches(0.44)

    # Why Selected Box
    add_card(slide, rx + Inches(0.15), Inches(4.50), Inches(4.18), Inches(1.6), bg_color=CARD_BG_EMERALD, border_color=BORDER_EMERALD)
    wb = slide.shapes.add_textbox(rx + Inches(0.25), Inches(4.55), Inches(3.98), Inches(1.5))
    wtf = wb.text_frame
    wtf.word_wrap = True
    wtf.margin_top = Inches(0)
    wtf.margin_left = Inches(0)
    
    wp1 = wtf.paragraphs[0]
    wp1.text = "🎯 Why Idea 06 Won?"
    wp1.font.size = Pt(11)
    wp1.font.bold = True
    wp1.font.color.rgb = EMERALD_GREEN
    
    wp2 = wtf.add_paragraph()
    wp2.text = (
        "• Bridges passive diagnosis with active remediation\n"
        "• Chrome Extension allows 1-click evaluation on LinkedIn\n"
        "• Combines accurate score + structured learning path\n"
        "• One solution. Every job role. Complete career readiness."
    )
    wp2.font.size = Pt(9)
    wp2.font.color.rgb = TEXT_PRIMARY
    wp2.space_before = Pt(2)

    # Evidence Pill
    add_pill(slide, Inches(0.5), Inches(6.38), Inches(12.333), Inches(0.38), "Evidence to Show:  Brainstorm Ideation Sheet  |  Weighted Prioritization Matrix (Value vs Feasibility)", bg_color=NAVY_HEADER, text_color=TEXT_WHITE, font_size=10)

    add_footer(slide, tagline="Explore Widely  |  Prioritize Rigorously  |  Deliver Maximum Value")


# ═════════════════════════════════════════════════════════════
# SLIDE 5: Metric 4 | Customer Journey - User Experience
# ═════════════════════════════════════════════════════════════

def build_slide_5(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg_white(slide)
    add_header(slide, metric_title="Metric 4 | Customer Journey | User Experience")
    add_slide_heading(
        slide,
        "Customer Journey: Understanding the User Experience",
        "A student's end-to-end journey with Career Mentor AI — from job hunting to placement readiness"
    )

    # Top Quote Callout
    q_card = add_card(slide, Inches(0.5), Inches(1.80), Inches(12.333), Inches(0.52), bg_color=CARD_BG_BLUE, border_color=BORDER_BLUE)
    qb = slide.shapes.add_textbox(Inches(0.7), Inches(1.84), Inches(11.9), Inches(0.42))
    qp = qb.text_frame.paragraphs[0]
    qp.text = "“I found an amazing backend role on LinkedIn, but I need to know if my resume qualifies and what skills I lack.”"
    qp.font.size = Pt(11)
    qp.font.bold = True
    qp.font.color.rgb = PRIMARY_BLUE

    # 7-Step Sequential Journey Cards (Horizontal Pipeline)
    steps = [
        {"step": "01", "title": "Discover", "action": "Opens portal or activates Chrome Extension on LinkedIn."},
        {"step": "02", "title": "Upload & Input", "action": "Uploads resume PDF & pastes target Job Description."},
        {"step": "03", "title": "NLP Extraction", "action": "System parses resume text & extracts technical competencies."},
        {"step": "04", "title": "Match Scoring", "action": "Computes match % (e.g. 68%) & categorizes alignment."},
        {"step": "05", "title": "Skill Gap Report", "action": "Reveals critical missing skills (e.g. Docker, FastAPI)."},
        {"step": "06", "title": "AI Roadmap", "action": "Receives 2-week learning roadmap with curated tutorials."},
        {"step": "07", "title": "Re-test & Apply", "action": "Builds mini-project, re-scores to 90%+, and applies!"}
    ]

    card_w = Inches(1.64)
    spacing = Inches(0.14)
    start_x = Inches(0.5)

    for i, s in enumerate(steps):
        cx = start_x + i * (card_w + spacing)
        cy = Inches(2.46)
        
        is_last = (i == len(steps) - 1)
        bg = CARD_BG_EMERALD if is_last else CARD_BG_SOFT
        border = BORDER_EMERALD if is_last else BORDER_LIGHT
        
        add_card(slide, cx, cy, card_w, Inches(2.15), bg_color=bg, border_color=border)
        add_pill(slide, cx + Inches(0.1), cy + Inches(0.1), card_w - Inches(0.2), Inches(0.28), f"STEP {s['step']}", bg_color=EMERALD_GREEN if is_last else PRIMARY_BLUE, font_size=9)
        
        tb = slide.shapes.add_textbox(cx + Inches(0.1), cy + Inches(0.48), card_w - Inches(0.2), Inches(1.55))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_top = Inches(0)
        tf.margin_left = Inches(0)
        
        p1 = tf.paragraphs[0]
        p1.text = s["title"]
        p1.font.size = Pt(11)
        p1.font.bold = True
        p1.font.color.rgb = TEXT_TITLE
        p1.alignment = PP_ALIGN.CENTER
        p1.space_before = Pt(4)
        
        p2 = tf.add_paragraph()
        p2.text = s["action"]
        p2.font.size = Pt(8.5)
        p2.font.color.rgb = TEXT_SECONDARY
        p2.alignment = PP_ALIGN.CENTER
        p2.space_before = Pt(4)

    # Detailed Example Journey (Walkthrough Grid)
    add_card(slide, Inches(0.5), Inches(4.80), Inches(12.333), Inches(1.42), bg_color=CARD_BG_SOFT, border_color=BORDER_LIGHT)
    
    col_data = [
        ("👤 User Persona", "Aman (Final Year MCA Student)", "Preparing for upcoming campus placement drives"),
        ("⚡ User Action", "Uploads resume for 'Junior Python Dev'", "Pastes job description containing 12 technical requirements"),
        ("❗ Pain Point Identified", "Match Score is only 62%", "Missing Docker containerization, FastAPI, and Unit Testing"),
        ("🚀 Career Mentor AI Impact", "Generates Tailored 10-Day Plan", "Provides FastAPI crash course + Docker repo build task")
    ]

    col_w = Inches(2.95)
    for idx, (title, l1, l2) in enumerate(col_data):
        cx = Inches(0.65) + idx * Inches(3.05)
        tb = slide.shapes.add_textbox(cx, Inches(4.88), col_w, Inches(1.25))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_top = Inches(0)
        tf.margin_left = Inches(0)
        
        p1 = tf.paragraphs[0]
        p1.text = title
        p1.font.size = Pt(10.5)
        p1.font.bold = True
        p1.font.color.rgb = PRIMARY_BLUE
        
        p2 = tf.add_paragraph()
        p2.text = l1
        p2.font.size = Pt(9.5)
        p2.font.bold = True
        p2.font.color.rgb = TEXT_TITLE
        p2.space_before = Pt(2)
        
        p3 = tf.add_paragraph()
        p3.text = l2
        p3.font.size = Pt(8.5)
        p3.font.color.rgb = TEXT_MUTED
        p3.space_before = Pt(2)

    # Evidence Pill
    add_pill(slide, Inches(0.5), Inches(6.38), Inches(12.333), Inches(0.38), "Evidence to Show:  User Journey Map  |  Student Touchpoint Analysis  |  Prototype Usability Feedback", bg_color=NAVY_HEADER, text_color=TEXT_WHITE, font_size=10)

    add_footer(slide, tagline="Real Journeys  |  Real Progress  |  A Successful Placement Tomorrow")


# ═════════════════════════════════════════════════════════════
# SLIDE 6: Metric 5A | Requirements Analysis (Part 1)
# ═════════════════════════════════════════════════════════════

def build_slide_6(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg_white(slide)
    add_header(slide, metric_title="Requirement Analysis (Part 1) | System Requirements")
    add_slide_heading(
        slide,
        "System Requirements: Functional & Operational Specifications",
        "Translating candidate needs into rigorous software engineering specifications"
    )

    # Left Column: Functional Requirements (Width 5.95")
    add_card(slide, Inches(0.5), Inches(1.85), Inches(5.95), Inches(4.90), bg_color=CARD_BG_SOFT, border_color=BORDER_LIGHT)
    
    f_hdr = slide.shapes.add_textbox(Inches(0.7), Inches(1.95), Inches(5.5), Inches(0.6))
    ftf = f_hdr.text_frame
    ftf.word_wrap = True
    fp1 = ftf.paragraphs[0]
    fp1.text = "⚙️  Functional Requirements (FR)"
    fp1.font.size = Pt(13)
    fp1.font.bold = True
    fp1.font.color.rgb = NAVY_HEADER
    
    fp2 = ftf.add_paragraph()
    fp2.text = "What the system must DO to solve the core problem"
    fp2.font.size = Pt(9.5)
    fp2.font.color.rgb = TEXT_MUTED

    fr_items = [
        ("FR01", "Resume Ingestion", "Parse PDF, DOCX, and text resumes with clean formatting extraction."),
        ("FR02", "JD Ingestion", "Capture target job descriptions via web text box or Chrome extension."),
        ("FR03", "Skill Extraction", "NLP Named Entity Recognition (NER) to extract tech skills & tools."),
        ("FR04", "Match Scoring", "Compute match % using TF-IDF Vectorizer & Cosine Similarity."),
        ("FR05", "Skill Gap Detection", "Classify skills into 'Matched', 'Critical Missing', and 'Secondary'."),
        ("FR06", "AI Roadmap Generation", "Generate weekly learning roadmaps with curated links via Gemini AI."),
        ("FR07", "Bullet-Point Optimizer", "Suggest impact-driven bullet rewrites with strong action verbs."),
        ("FR08", "Progress History", "Save evaluation reports and track score improvements over iterations.")
    ]

    fy = Inches(2.62)
    for fid, ftitle, fdesc in fr_items:
        add_pill(slide, Inches(0.7), fy, Inches(0.62), Inches(0.24), fid, bg_color=PRIMARY_BLUE, font_size=8.5)
        tb = slide.shapes.add_textbox(Inches(1.4), fy - Inches(0.04), Inches(4.8), Inches(0.42))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_top = Inches(0)
        tf.margin_left = Inches(0)
        p = tf.paragraphs[0]
        p.text = f"{ftitle}: "
        p.font.size = Pt(9)
        p.font.bold = True
        p.font.color.rgb = TEXT_TITLE
        run = p.add_run()
        run.text = fdesc
        run.font.size = Pt(8.5)
        run.font.bold = False
        run.font.color.rgb = TEXT_SECONDARY
        fy += Inches(0.50)

    # Right Column: Operational Requirements (Width 5.95")
    add_card(slide, Inches(6.88), Inches(1.85), Inches(5.95), Inches(4.90), bg_color=CARD_BG_SOFT, border_color=BORDER_LIGHT)
    
    o_hdr = slide.shapes.add_textbox(Inches(7.08), Inches(1.95), Inches(5.5), Inches(0.6))
    otf = o_hdr.text_frame
    otf.word_wrap = True
    op1 = otf.paragraphs[0]
    op1.text = "🛡️  Operational Requirements (OR)"
    op1.font.size = Pt(13)
    op1.font.bold = True
    op1.font.color.rgb = PRIMARY_BLUE
    
    op2 = otf.add_paragraph()
    op2.text = "Non-functional quality attributes for production reliability"
    op2.font.size = Pt(9.5)
    op2.font.color.rgb = TEXT_MUTED

    or_items = [
        ("OR01", "Usability", "Intuitive student-friendly light UI requiring zero onboarding tutorials."),
        ("OR02", "Response Time", "Complete analysis & roadmap generation in under 4 seconds."),
        ("OR03", "High Availability", "99.9% uptime with stateless cloud-native containerized architecture."),
        ("OR04", "Cross-Platform", "Responsive on Desktop/Tablet + Chrome Extension for LinkedIn/Naukri."),
        ("OR05", "Scalability", "Asynchronous FastAPI design handling concurrent document uploads."),
        ("OR06", "Privacy & Security", "Ephemeral processing; user resumes are never shared or sold."),
        ("OR07", "Accuracy", "Curated IT skill ontology minimizing false negatives and hallucinations."),
        ("OR08", "Maintainability", "Decoupled modular architecture with clean REST API contracts.")
    ]

    oy = Inches(2.62)
    for oid, otitle, odesc in or_items:
        add_pill(slide, Inches(7.08), oy, Inches(0.62), Inches(0.24), oid, bg_color=ROYAL_BLUE, font_size=8.5)
        tb = slide.shapes.add_textbox(Inches(7.78), oy - Inches(0.04), Inches(4.8), Inches(0.42))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_top = Inches(0)
        tf.margin_left = Inches(0)
        p = tf.paragraphs[0]
        p.text = f"{otitle}: "
        p.font.size = Pt(9)
        p.font.bold = True
        p.font.color.rgb = TEXT_TITLE
        run = p.add_run()
        run.text = odesc
        run.font.size = Pt(8.5)
        run.font.bold = False
        run.font.color.rgb = TEXT_SECONDARY
        oy += Inches(0.50)

    add_footer(slide, tagline="Understand Needs  |  Define Requirements  |  Build for Real Students")


# ═════════════════════════════════════════════════════════════
# SLIDE 7: Metric 5B & 5C | Technical Requirements & Flow
# ═════════════════════════════════════════════════════════════

def build_slide_7(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg_white(slide)
    add_header(slide, metric_title="Requirement Analysis (Part 2) | Technical Flow")
    add_slide_heading(
        slide,
        "Technical Requirements & System Flow Architecture",
        "How does the system work? End-to-end data pipeline and complete technology stack"
    )

    # Left Column: Step-by-Step System Flow (Width 5.8")
    add_card(slide, Inches(0.5), Inches(1.85), Inches(5.8), Inches(4.90), bg_color=CARD_BG_SOFT, border_color=BORDER_LIGHT)
    
    flow_hdr = slide.shapes.add_textbox(Inches(0.7), Inches(1.95), Inches(5.4), Inches(0.5))
    ftf = flow_hdr.text_frame
    fp = ftf.paragraphs[0]
    fp.text = "🔄  End-to-End System Flow"
    fp.font.size = Pt(13)
    fp.font.bold = True
    fp.font.color.rgb = NAVY_HEADER

    flow_steps = [
        ("Step 1", "User Input Layer", "Resume PDF uploaded via Web UI or JD scraped via Chrome Extension."),
        ("Step 2", "Text Extraction & Normalization", "PyPDF2 / pdfplumber parses text; regex cleans formatting."),
        ("Step 3", "NLP Skill Extraction Engine", "Dictionary & NER pipeline extracts tech skills, libraries & tools."),
        ("Step 4", "Matching & Scoring Algorithm", "Scikit-learn TF-IDF + Cosine Similarity calculates match score %."),
        ("Step 5", "AI Career Mentor Engine", "Google Gemini 1.5 Flash generates tailored learning milestones."),
        ("Step 6", "Interactive UI Dashboard", "Renders Match Gauge, Skill Tags, and Actionable Roadmap.")
    ]

    sy = Inches(2.55)
    for st, title, desc in flow_steps:
        add_card(slide, Inches(0.7), sy, Inches(5.4), Inches(0.58), bg_color=CARD_BG_WHITE, border_color=BORDER_LIGHT)
        add_pill(slide, Inches(0.8), sy + Inches(0.12), Inches(0.75), Inches(0.32), st, bg_color=PRIMARY_BLUE, font_size=8.5)
        
        tb = slide.shapes.add_textbox(Inches(1.65), sy + Inches(0.06), Inches(4.35), Inches(0.5))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_top = Inches(0)
        tf.margin_left = Inches(0)
        p = tf.paragraphs[0]
        p.text = f"{title}\n"
        p.font.size = Pt(9.5)
        p.font.bold = True
        p.font.color.rgb = TEXT_TITLE
        run = p.add_run()
        run.text = desc
        run.font.size = Pt(8)
        run.font.bold = False
        run.font.color.rgb = TEXT_SECONDARY
        sy += Inches(0.68)

    # Right Column: Technical Requirements & Tech Stack (Width 6.1")
    add_card(slide, Inches(6.7), Inches(1.85), Inches(6.133), Inches(4.90), bg_color=CARD_BG_SOFT, border_color=BORDER_LIGHT)
    
    tech_hdr = slide.shapes.add_textbox(Inches(6.9), Inches(1.95), Inches(5.7), Inches(0.5))
    ttf = tech_hdr.text_frame
    tp = ttf.paragraphs[0]
    tp.text = "💻  Technology Stack & Specifications"
    tp.font.size = Pt(13)
    tp.font.bold = True
    tp.font.color.rgb = PRIMARY_BLUE

    tech_stack = [
        ("Frontend Web App", "React 18, Vite, Vanilla CSS Design System, Responsive UI components"),
        ("Chrome Extension", "Manifest V3, Background Service Worker, Content Scripts (LinkedIn/Naukri)"),
        ("Backend Framework", "Python 3.11+, FastAPI (REST APIs), Uvicorn ASGI Server, Pydantic"),
        ("AI & NLP Engine", "Google Gemini 1.5 Flash API, Scikit-learn (TF-IDF Vectorizer), NLTK"),
        ("Document Parsing", "PyPDF2, pdfplumber, python-docx for document structure extraction"),
        ("Database & Storage", "SQLite / ChromaDB for vector embeddings & session history logs"),
        ("Deployment & DevOps", "Docker containerization, Uvicorn, REST API with CORS headers")
    ]

    ty = Inches(2.52)
    for cat, details in tech_stack:
        add_card(slide, Inches(6.9), ty, Inches(5.733), Inches(0.55), bg_color=CARD_BG_WHITE, border_color=BORDER_LIGHT)
        add_pill(slide, Inches(7.0), ty + Inches(0.12), Inches(1.5), Inches(0.30), cat, bg_color=ROYAL_BLUE, font_size=8.5)
        
        tb = slide.shapes.add_textbox(Inches(8.6), ty + Inches(0.08), Inches(3.9), Inches(0.42))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_top = Inches(0)
        tf.margin_left = Inches(0)
        p = tf.paragraphs[0]
        p.text = details
        p.font.size = Pt(8.5)
        p.font.color.rgb = TEXT_SECONDARY
        ty += Inches(0.60)

    add_footer(slide, tagline="Plan the Tech  |  Build the Solution  |  Empower Career Success")


# ═════════════════════════════════════════════════════════════
# SLIDE 8: Metric 6 | Interpretation & Modeling - System Models
# ═════════════════════════════════════════════════════════════

def build_slide_8(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg_white(slide)
    add_header(slide, metric_title="Metric 6 | Interpretation & Modeling")
    add_slide_heading(
        slide,
        "Interpretation & Modeling: Turning Requirements into System Models",
        "Architecting formal User, Application, and Data Models to structure the implementation"
    )

    # 3 Columns for 3 Models (Width 3.85" each)
    models = [
        {
            "badge": "MODEL 01",
            "title": "User Model",
            "subtitle": "Actor Personas & Interactions",
            "pill_bg": PRIMARY_BLUE,
            "items": [
                ("Primary Actor", "College student / job candidate seeking placement."),
                ("Secondary Actor", "Campus Placement Officer / Evaluator."),
                ("Attributes", "Target role, education, resume file, skill list."),
                ("Key Actions", "Upload resume, paste JD, inspect gap score, generate roadmap, track milestones."),
                ("Goal", "Maximize ATS compatibility and achieve job readiness.")
            ]
        },
        {
            "badge": "MODEL 02",
            "title": "Application Model",
            "subtitle": "5-Layer Component Architecture",
            "pill_bg": ROYAL_BLUE,
            "items": [
                ("Presentation Layer", "React Web Dashboard & Chrome Extension."),
                ("API Gateway", "FastAPI endpoints (/analyze, /roadmap, /skills)."),
                ("Processing Engine", "PDF Parser + Normalizer + Skill Regex/NER."),
                ("AI/LLM Service", "TF-IDF Matcher + Google Gemini 1.5 Flash."),
                ("Data Layer", "SQLite / ChromaDB storage for cached roadmaps.")
            ]
        },
        {
            "badge": "MODEL 03",
            "title": "Data Model",
            "subtitle": "Key Entities & Relationships",
            "pill_bg": PURPLE_ACCENT,
            "items": [
                ("UserEntity", "userId, email, name, targetRole, createdAt"),
                ("ResumeEntity", "resumeId, rawText, extractedSkills[], expYears"),
                ("JobDescEntity", "jdId, jobTitle, company, requiredSkills[]"),
                ("AnalysisReport", "reportId, matchScore, matchedSkills[], gaps[]"),
                ("RoadmapEntity", "roadmapId, weeklyMilestones[], courseLinks[]")
            ]
        }
    ]

    card_w = Inches(3.85)
    spacing = Inches(0.38)
    start_x = Inches(0.5)

    for i, m in enumerate(models):
        cx = start_x + i * (card_w + spacing)
        cy = Inches(1.85)
        add_card(slide, cx, cy, card_w, Inches(4.35), bg_color=CARD_BG_SOFT, border_color=BORDER_LIGHT)
        
        # Pill & Title
        add_pill(slide, cx + Inches(0.15), cy + Inches(0.15), Inches(1.0), Inches(0.28), m["badge"], bg_color=m["pill_bg"], font_size=9)
        
        tb = slide.shapes.add_textbox(cx + Inches(1.25), cy + Inches(0.10), card_w - Inches(1.35), Inches(0.6))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_top = Inches(0)
        tf.margin_left = Inches(0)
        p1 = tf.paragraphs[0]
        p1.text = m["title"]
        p1.font.size = Pt(12)
        p1.font.bold = True
        p1.font.color.rgb = TEXT_TITLE
        
        p2 = tf.add_paragraph()
        p2.text = m["subtitle"]
        p2.font.size = Pt(8.5)
        p2.font.color.rgb = TEXT_MUTED

        # Divider
        l = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, cx + Inches(0.15), cy + Inches(0.72), card_w - Inches(0.3), Pt(1))
        l.fill.solid()
        l.fill.fore_color.rgb = BORDER_LIGHT
        l.line.fill.background()

        # Items
        iy = cy + Inches(0.85)
        for label, val in m["items"]:
            itb = slide.shapes.add_textbox(cx + Inches(0.15), iy, card_w - Inches(0.3), Inches(0.6))
            itf = itb.text_frame
            itf.word_wrap = True
            itf.margin_top = Inches(0)
            itf.margin_left = Inches(0)
            p = itf.paragraphs[0]
            p.text = f"• {label}: "
            p.font.size = Pt(9)
            p.font.bold = True
            p.font.color.rgb = PRIMARY_BLUE
            run = p.add_run()
            run.text = val
            run.font.size = Pt(8.5)
            run.font.bold = False
            run.font.color.rgb = TEXT_SECONDARY
            iy += Inches(0.65)

    # Key Message Banner
    add_card(slide, Inches(0.5), Inches(6.32), Inches(12.333), Inches(0.62), bg_color=CARD_BG_BLUE, border_color=BORDER_BLUE)
    kb = slide.shapes.add_textbox(Inches(0.7), Inches(6.36), Inches(11.9), Inches(0.52))
    ktf = kb.text_frame
    ktf.word_wrap = True
    kp = ktf.paragraphs[0]
    kp.text = "Key Message: System models translate abstract requirements into a concrete engineering blueprint, ensuring scalable code architecture and reliable data flows."
    kp.font.size = Pt(10.5)
    kp.font.bold = True
    kp.font.color.rgb = PRIMARY_BLUE

    add_footer(slide, tagline="Understand Requirements  |  Model the Architecture  |  Guarantee Quality")


# ═════════════════════════════════════════════════════════════
# SLIDE 9: Metric 7 | Our Complete Journey - Connecting Metrics
# ═════════════════════════════════════════════════════════════

def build_slide_9(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg_white(slide)
    add_header(slide, metric_title="Metric 7 | Our Complete Journey | Summary")
    add_slide_heading(
        slide,
        "Our Complete Journey: How All the Metrics Connect",
        "A step-by-step engineering progression from real user empathy to a working AI prototype"
    )

    # Central Narrative Box
    add_card(slide, Inches(0.5), Inches(1.80), Inches(12.333), Inches(0.62), bg_color=CARD_BG_BLUE, border_color=BORDER_BLUE)
    nb = slide.shapes.add_textbox(Inches(0.65), Inches(1.82), Inches(12.0), Inches(0.56))
    ntf = nb.text_frame
    ntf.word_wrap = True
    ntf.margin_top = Inches(0.04)
    ntf.margin_bottom = Inches(0.02)
    ntf.margin_left = Inches(0.05)
    ntf.margin_right = Inches(0.05)
    np = ntf.paragraphs[0]
    np.text = "“We didn't start by building code. We started by understanding the job seeker, defining the core challenge, prioritizing solutions, mapping journeys, analyzing requirements, and modeling the architecture.”"
    np.font.size = Pt(10.5)
    np.font.bold = True
    np.font.color.rgb = PRIMARY_BLUE

    # 7 Process Stages Horizontal Cards
    stages = [
        {"num": "1", "name": "EMPATHISE", "metric": "Metric 1", "items": ["25+ Student Interviews", "75% ATS Rejection Pain", "Empathy Mapping Done"]},
        {"num": "2", "name": "DEFINE", "metric": "Metric 2", "items": ["5W Framework Applied", "Root Causes Isolated", "Measurable Statement"]},
        {"num": "3", "name": "BRAINSTORM", "metric": "Metric 3", "items": ["6 Concepts Evaluated", "4-Pillar Matrix Scored", "Career Mentor Chosen"]},
        {"num": "4", "name": "JOURNEY", "metric": "Metric 4", "items": ["7-Step User Flow", "Friction Removed", "Progress & Feedback"]},
        {"num": "5", "name": "REQUIREMENTS", "metric": "Metric 5A-C", "items": ["8 Functional Req (FR)", "8 Operational Req (OR)", "End-to-End System Flow"]},
        {"num": "6", "name": "MODELING", "metric": "Metric 6", "items": ["User Interaction Model", "5-Layer Architecture", "Relational Data Schema"]},
        {"num": "7", "name": "WORKING MVP", "metric": "Delivery", "items": ["FastAPI REST APIs", "React Web Dashboard", "Chrome Ext + Gemini AI"], "highlight": True}
    ]

    card_w = Inches(1.64)
    spacing = Inches(0.14)
    start_x = Inches(0.5)

    for i, st in enumerate(stages):
        cx = start_x + i * (card_w + spacing)
        cy = Inches(2.55)
        
        is_hl = st.get("highlight", False)
        bg = CARD_BG_EMERALD if is_hl else CARD_BG_SOFT
        border = BORDER_EMERALD if is_hl else BORDER_LIGHT
        
        add_card(slide, cx, cy, card_w, Inches(2.65), bg_color=bg, border_color=border)
        add_pill(slide, cx + Inches(0.1), cy + Inches(0.12), card_w - Inches(0.2), Inches(0.28), st["name"], bg_color=EMERALD_GREEN if is_hl else PRIMARY_BLUE, font_size=8.5)
        
        tb = slide.shapes.add_textbox(cx + Inches(0.08), cy + Inches(0.46), card_w - Inches(0.16), Inches(2.1))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_top = Inches(0)
        tf.margin_left = Inches(0)
        
        p1 = tf.paragraphs[0]
        p1.text = st["metric"]
        p1.font.size = Pt(8.5)
        p1.font.bold = True
        p1.font.color.rgb = TEXT_MUTED
        p1.alignment = PP_ALIGN.CENTER
        p1.space_before = Pt(2)
        
        for item in st["items"]:
            p = tf.add_paragraph()
            p.text = f"• {item}"
            p.font.size = Pt(8)
            p.font.color.rgb = TEXT_PRIMARY if is_hl else TEXT_SECONDARY
            p.space_before = Pt(3)

    # Deliverables Checklist Bar
    add_card(slide, Inches(0.5), Inches(5.35), Inches(12.333), Inches(0.85), bg_color=CARD_BG_SOFT, border_color=BORDER_LIGHT)
    
    cb = slide.shapes.add_textbox(Inches(0.7), Inches(5.42), Inches(11.9), Inches(0.7))
    ctf = cb.text_frame
    ctf.word_wrap = True
    ctf.margin_top = Inches(0)
    ctf.margin_left = Inches(0)
    
    cp1 = ctf.paragraphs[0]
    cp1.text = "🎯  MSE-1 Tangible Deliverables Achieved:"
    cp1.font.size = Pt(11)
    cp1.font.bold = True
    cp1.font.color.rgb = NAVY_HEADER
    
    cp2 = ctf.add_paragraph()
    cp2.text = (
        "✓ Full-Stack Python FastAPI Backend with REST APIs    "
        "✓ React 18 Web Dashboard with Real-time Scoring    "
        "✓ Manifest V3 Chrome Extension for LinkedIn Scraping    "
        "✓ Gemini AI Dynamic Learning Roadmap Engine"
    )
    cp2.font.size = Pt(9.5)
    cp2.font.bold = True
    cp2.font.color.rgb = PRIMARY_BLUE
    cp2.space_before = Pt(3)

    add_footer(slide, tagline="FROM UNDERSTANDING  |  TO MODELING  |  TO EMPOWERING CAREERS")


# ═════════════════════════════════════════════════════════════
# SLIDE 10: Conclusion, Project Impact, Live Demo & Q&A
# ═════════════════════════════════════════════════════════════

def build_slide_10(prs):
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg_white(slide)
    add_header(slide, metric_title="Evaluation & Live Demonstration")
    add_slide_heading(
        slide,
        "Project Summary, Impact & Evaluation Q&A",
        "Empowering candidates with AI-driven placement readiness and measurable career outcomes"
    )

    # 3 Summary Cards
    cols = [
        {
            "title": "🚀 Key Achievements",
            "bg": CARD_BG_BLUE,
            "border": BORDER_BLUE,
            "color": PRIMARY_BLUE,
            "items": [
                "Automated end-to-end resume benchmarking against target job descriptions.",
                "Hybrid NLP matching (TF-IDF + Cosine Similarity + Gemini AI).",
                "Frictionless 1-click Chrome Extension for LinkedIn & job boards.",
                "Zero manual guessing: dynamic step-by-step learning roadmaps."
            ]
        },
        {
            "title": "📈 Measurable Impact",
            "bg": CARD_BG_EMERALD,
            "border": BORDER_EMERALD,
            "color": EMERALD_GREEN,
            "items": [
                "Drastically boosts ATS pass rates by aligning role keywords.",
                "Saves 10+ hours per candidate during placement preparation.",
                "Converts rejection confusion into clear, actionable study goals.",
                "Directly bridges college curriculum with live industry demands."
            ]
        },
        {
            "title": "🔮 Future Scope (Post MSE-1)",
            "bg": CARD_BG_PURPLE,
            "border": BORDER_PURPLE,
            "color": PURPLE_ACCENT,
            "items": [
                "GitHub Repository & Commit Analysis for verified coding skills.",
                "AI Voice Mock Interviews tailored to detected skill gaps.",
                "Institutional Dashboard for College Placement Cells to track cohort readiness."
            ]
        }
    ]

    card_w = Inches(3.85)
    spacing = Inches(0.38)
    start_x = Inches(0.5)

    for i, c in enumerate(cols):
        cx = start_x + i * (card_w + spacing)
        cy = Inches(1.85)
        add_card(slide, cx, cy, card_w, Inches(3.10), bg_color=c["bg"], border_color=c["border"])
        
        tb = slide.shapes.add_textbox(cx + Inches(0.15), cy + Inches(0.12), card_w - Inches(0.3), Inches(2.85))
        tf = tb.text_frame
        tf.word_wrap = True
        tf.margin_top = Inches(0)
        tf.margin_left = Inches(0)
        
        p1 = tf.paragraphs[0]
        p1.text = c["title"]
        p1.font.size = Pt(13)
        p1.font.bold = True
        p1.font.color.rgb = c["color"]
        
        for it in c["items"]:
            p = tf.add_paragraph()
            p.text = f"• {it}"
            p.font.size = Pt(9)
            p.font.color.rgb = TEXT_PRIMARY
            p.space_before = Pt(4)

    # Team Roll Numbers & Department Box
    add_card(slide, Inches(0.5), Inches(5.12), Inches(12.333), Inches(1.15), bg_color=CARD_BG_SOFT, border_color=BORDER_LIGHT)
    
    tb_box = slide.shapes.add_textbox(Inches(0.7), Inches(5.18), Inches(11.9), Inches(1.0))
    tbtf = tb_box.text_frame
    tbtf.word_wrap = True
    tbtf.margin_top = Inches(0)
    tbtf.margin_left = Inches(0)
    
    tp1 = tbtf.paragraphs[0]
    tp1.text = "Project Team Members & Roll Numbers:"
    tp1.font.size = Pt(11)
    tp1.font.bold = True
    tp1.font.color.rgb = NAVY_HEADER
    
    tp2 = tbtf.add_paragraph()
    tp2.text = (
        "Jatin Jangid (2228mca0068)   |   Nitin (2628mca0275)   |   "
        "Naina (2628mca0003)   |   Ilma (2628mca0146)"
    )
    tp2.font.size = Pt(12)
    tp2.font.bold = True
    tp2.font.color.rgb = PRIMARY_BLUE
    tp2.space_before = Pt(2)
    
    tp3 = tbtf.add_paragraph()
    tp3.text = "Department of Computer Applications  |  KIET Group of Institutions, Delhi-NCR, Ghaziabad, UP (India)"
    tp3.font.size = Pt(9.5)
    tp3.font.color.rgb = TEXT_MUTED
    tp3.space_before = Pt(2)

    # Live Demo & Evaluation Prompt Box
    add_pill(slide, Inches(0.5), Inches(6.38), Inches(12.333), Inches(0.38), "✨  Open for Faculty Evaluation, Live Demonstration & Questions  ✨", bg_color=NAVY_HEADER, text_color=TEXT_WHITE, font_size=11)

    add_footer(slide, tagline="Thank You  |  Department of Computer Applications  |  KIET University")


# ═════════════════════════════════════════════════════════════
# Main Execution
# ═════════════════════════════════════════════════════════════

def main():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    print("Building Slide 1: Title & Overview...")
    build_slide_1(prs)

    print("Building Slide 2: Metric 1 - Empathise & Discover...")
    build_slide_2(prs)

    print("Building Slide 3: Metric 2 - Problem Statement (5W)...")
    build_slide_3(prs)

    print("Building Slide 4: Metric 3 - Brainstorm & Prioritize...")
    build_slide_4(prs)

    print("Building Slide 5: Metric 4 - Customer Journey...")
    build_slide_5(prs)

    print("Building Slide 6: Metric 5A - Requirements (Part 1)...")
    build_slide_6(prs)

    print("Building Slide 7: Metric 5B & 5C - Technical Flow...")
    build_slide_7(prs)

    print("Building Slide 8: Metric 6 - Interpretation & Modeling...")
    build_slide_8(prs)

    print("Building Slide 9: Metric 7 - Our Complete Journey...")
    build_slide_9(prs)

    print("Building Slide 10: Conclusion, Live Demo & Q&A...")
    build_slide_10(prs)

    prs.save(OUTPUT_PPTX)
    print(f"\nPresentation successfully saved to:\n{OUTPUT_PPTX}")
    
    # Also try to save to original name if unlocked
    orig_path = os.path.join(PROJ_DIR, "Career_Mentor_AI_MSE1_Presentation.pptx")
    try:
        prs.save(orig_path)
        print(f"Also updated:\n{orig_path}")
    except Exception:
        print("Note: Original 'Career_Mentor_AI_MSE1_Presentation.pptx' is currently open in PowerPoint.")


if __name__ == "__main__":
    main()

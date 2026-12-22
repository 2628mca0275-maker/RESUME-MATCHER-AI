"""
Generate MSE-1 Project Evaluation PPT for
Personalized Career Mentor AI with Skill Gap Analysis
"""

from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
import os

# ── Constants ──────────────────────────────────────────────
SLIDE_W = Inches(13.333)
SLIDE_H = Inches(7.5)

# Colors
DARK_BG      = RGBColor(0x0F, 0x17, 0x2A)    # Deep navy
ACCENT_BLUE  = RGBColor(0x3B, 0x82, 0xF6)    # Vibrant blue
ACCENT_CYAN  = RGBColor(0x06, 0xB6, 0xD4)    # Cyan accent
ACCENT_PURPLE= RGBColor(0x8B, 0x5C, 0xF6)    # Purple accent
ACCENT_GREEN = RGBColor(0x10, 0xB9, 0x81)    # Green
ACCENT_RED   = RGBColor(0xEF, 0x44, 0x44)    # Red
ACCENT_AMBER = RGBColor(0xF5, 0x9E, 0x0B)    # Amber/orange
WHITE        = RGBColor(0xFF, 0xFF, 0xFF)
LIGHT_GRAY   = RGBColor(0x94, 0xA3, 0xB8)
SUBTLE_GRAY  = RGBColor(0xCB, 0xD5, 0xE1)
CARD_BG      = RGBColor(0x1E, 0x29, 0x3B)    # Card background
CARD_BORDER  = RGBColor(0x33, 0x41, 0x55)
SECTION_BG   = RGBColor(0x0C, 0x12, 0x20)    # Darker sections

# Screenshot paths (from the project)
PROJ_DIR = os.path.dirname(os.path.abspath(__file__))
SCREENSHOT_1 = os.path.join(PROJ_DIR, "frontend", "qa-screens", "home-desktop.png")


# ── Helpers ────────────────────────────────────────────────

def add_dark_bg(slide, color=DARK_BG):
    """Fill entire slide with dark background."""
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_gradient_bar(slide, left, top, width, height, color1, color2):
    """Add a gradient accent bar."""
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, width, height)
    shape.fill.solid()
    shape.fill.fore_color.rgb = color1
    shape.line.fill.background()


def add_accent_line(slide, left, top, width, color=ACCENT_BLUE):
    """Add thin accent line."""
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, width, Pt(3))
    shape.fill.solid()
    shape.fill.fore_color.rgb = color
    shape.line.fill.background()


def add_text_box(slide, left, top, width, height, text, font_size=18,
                 bold=False, color=WHITE, alignment=PP_ALIGN.LEFT, font_name="Calibri"):
    """Add styled text box."""
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = text
    p.font.size = Pt(font_size)
    p.font.bold = bold
    p.font.color.rgb = color
    p.font.name = font_name
    p.alignment = alignment
    return txBox


def add_card(slide, left, top, width, height, bg_color=CARD_BG, border_color=CARD_BORDER):
    """Add a rounded-corner card shape."""
    shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
    shape.fill.solid()
    shape.fill.fore_color.rgb = bg_color
    shape.line.color.rgb = border_color
    shape.line.width = Pt(1)
    return shape


def add_badge(slide, left, top, text, bg_color=ACCENT_BLUE, text_color=WHITE, width=None):
    """Add a small badge/pill shape with text."""
    w = width or Inches(2.2)
    shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, w, Inches(0.38))
    shape.fill.solid()
    shape.fill.fore_color.rgb = bg_color
    shape.line.fill.background()
    tf = shape.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = text
    p.font.size = Pt(10)
    p.font.bold = True
    p.font.color.rgb = text_color
    p.font.name = "Calibri"
    p.alignment = PP_ALIGN.CENTER
    return shape


def add_metric_badge(slide, left, top, metric_text):
    """Add metric label badge at top-left."""
    shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, Inches(3.5), Inches(0.45))
    shape.fill.solid()
    shape.fill.fore_color.rgb = ACCENT_BLUE
    shape.line.fill.background()
    tf = shape.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = metric_text
    p.font.size = Pt(14)
    p.font.bold = True
    p.font.color.rgb = WHITE
    p.font.name = "Calibri"
    p.alignment = PP_ALIGN.CENTER


def add_icon_circle(slide, left, top, size, color, text="", text_color=WHITE):
    """Add colored circle with icon text."""
    shape = slide.shapes.add_shape(MSO_SHAPE.OVAL, left, top, size, size)
    shape.fill.solid()
    shape.fill.fore_color.rgb = color
    shape.line.fill.background()
    if text:
        tf = shape.text_frame
        tf.word_wrap = False
        p = tf.paragraphs[0]
        p.text = text
        p.font.size = Pt(int(size / Pt(1) * 0.35))
        p.font.bold = True
        p.font.color.rgb = text_color
        p.font.name = "Calibri"
        p.alignment = PP_ALIGN.CENTER
    return shape


def add_numbered_item(slide, left, top, number, text, width=Inches(5.5), num_color=ACCENT_BLUE):
    """Add a numbered list item with circle number."""
    # Number circle
    circle = slide.shapes.add_shape(MSO_SHAPE.OVAL, left, top, Inches(0.4), Inches(0.4))
    circle.fill.solid()
    circle.fill.fore_color.rgb = num_color
    circle.line.fill.background()
    tf = circle.text_frame
    p = tf.paragraphs[0]
    p.text = str(number)
    p.font.size = Pt(12)
    p.font.bold = True
    p.font.color.rgb = WHITE
    p.font.name = "Calibri"
    p.alignment = PP_ALIGN.CENTER

    # Text
    add_text_box(slide, left + Inches(0.55), top + Inches(0.03), width, Inches(0.4),
                 text, font_size=13, color=SUBTLE_GRAY)


def add_bullet_items(slide, left, top, width, items, font_size=13, color=SUBTLE_GRAY, spacing=0.38):
    """Add bullet list items."""
    for i, item in enumerate(items):
        # Bullet dot
        dot = slide.shapes.add_shape(MSO_SHAPE.OVAL, left, top + Inches(i * spacing) + Inches(0.08),
                                      Inches(0.08), Inches(0.08))
        dot.fill.solid()
        dot.fill.fore_color.rgb = ACCENT_BLUE
        dot.line.fill.background()
        # Text
        add_text_box(slide, left + Inches(0.2), top + Inches(i * spacing),
                     width, Inches(0.35), item, font_size=font_size, color=color)


def add_footer(slide):
    """Add subtle footer with project name."""
    add_text_box(slide, Inches(0.5), Inches(7.0), Inches(6), Inches(0.35),
                 "Personalized Career Mentor AI  |  KIET Group of Institutions  |  SmartBridge",
                 font_size=9, color=LIGHT_GRAY)
    add_accent_line(slide, Inches(0.5), Inches(6.95), Inches(12.3), CARD_BORDER)


# ═══════════════════════════════════════════════════════════
#                       SLIDES
# ═══════════════════════════════════════════════════════════

def slide_title(prs):
    """Slide 1: Title / Cover Slide"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])  # blank
    add_dark_bg(slide)

    # Top accent bar
    add_gradient_bar(slide, Inches(0), Inches(0), SLIDE_W, Inches(0.06), ACCENT_BLUE, ACCENT_CYAN)

    # University & SmartBridge branding
    add_text_box(slide, Inches(0.6), Inches(0.25), Inches(5), Inches(0.35),
                 "KIET Group of Institutions  |  Delhi-NCR, Ghaziabad, UP (India)",
                 font_size=11, color=LIGHT_GRAY, bold=False)

    add_text_box(slide, Inches(8.5), Inches(0.25), Inches(4.5), Inches(0.35),
                 "SmartBridge  |  AI Fundamentals & Python Programming",
                 font_size=11, color=LIGHT_GRAY, alignment=PP_ALIGN.RIGHT)

    # Badge
    add_badge(slide, Inches(4.8), Inches(1.2), "MSE-1  PROJECT-BASED LEARNING",
              bg_color=ACCENT_PURPLE, width=Inches(3.7))

    # Main title
    add_text_box(slide, Inches(1.5), Inches(2.0), Inches(10.3), Inches(0.8),
                 "Personalized Career Mentor AI",
                 font_size=42, bold=True, color=WHITE, alignment=PP_ALIGN.CENTER,
                 font_name="Calibri")

    add_text_box(slide, Inches(1.5), Inches(2.8), Inches(10.3), Inches(0.6),
                 "with Skill Gap Analysis",
                 font_size=36, bold=True, color=ACCENT_CYAN, alignment=PP_ALIGN.CENTER,
                 font_name="Calibri")

    # Subtitle
    add_text_box(slide, Inches(2.5), Inches(3.6), Inches(8.3), Inches(0.5),
                 "AI-Powered Resume Matching  |  Skill Gap Detection  |  Career Intelligence",
                 font_size=16, color=LIGHT_GRAY, alignment=PP_ALIGN.CENTER)

    # Accent line
    add_accent_line(slide, Inches(5.5), Inches(4.2), Inches(2.3), ACCENT_BLUE)

    # Team info card
    card = add_card(slide, Inches(2.0), Inches(4.6), Inches(9.3), Inches(2.4))

    add_text_box(slide, Inches(2.3), Inches(4.75), Inches(8.7), Inches(0.35),
                 "TEAM MEMBERS", font_size=14, bold=True, color=ACCENT_BLUE,
                 alignment=PP_ALIGN.CENTER)

    # Team member entries in 2x2 grid
    members = [
        ("Jatin Jangid", "2228MCA0068"),
        ("Nitin", "2628MCA0275"),
        ("Naina Vats", "2628MCA0003"),
        ("Ilma Chaudhary", "2628MCA0146"),
    ]

    for i, (name, roll) in enumerate(members):
        col = i % 2
        row = i // 2
        x = Inches(2.8) + col * Inches(4.5)
        y = Inches(5.2) + row * Inches(0.7)

        # Icon circle
        add_icon_circle(slide, x, y + Inches(0.02), Inches(0.35), ACCENT_BLUE, str(i + 1))

        # Name
        add_text_box(slide, x + Inches(0.45), y, Inches(3), Inches(0.35),
                     name, font_size=16, bold=True, color=WHITE)
        # Roll
        add_text_box(slide, x + Inches(0.45), y + Inches(0.3), Inches(3), Inches(0.3),
                     f"Roll No: {roll}", font_size=12, color=LIGHT_GRAY)

    # Bottom tagline
    add_text_box(slide, Inches(2.5), Inches(7.1), Inches(8.3), Inches(0.3),
                 "Smarter Resumes  |  Better Careers  |  AI-Powered Insights",
                 font_size=11, color=LIGHT_GRAY, alignment=PP_ALIGN.CENTER)


def slide_metric1_innovation(prs):
    """Slide 2: Metric 1 – Innovation & Problem Solving (Empathise & Discover)"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_dark_bg(slide)

    add_metric_badge(slide, Inches(0.5), Inches(0.3), "Metric 1  |  Innovation & Problem Solving")

    add_text_box(slide, Inches(0.5), Inches(0.9), Inches(12), Inches(0.55),
                 "Empathise & Discover — Understanding the User",
                 font_size=28, bold=True, color=WHITE)

    add_text_box(slide, Inches(0.5), Inches(1.45), Inches(10), Inches(0.5),
                 '"Before building the solution, we first understood the people experiencing the problem."',
                 font_size=14, color=LIGHT_GRAY, font_name="Calibri")

    # Discovery cards
    discoveries = [
        ("Resume Gaps", "Candidates often have relevant skills\nbut fail to articulate them properly\nin their resume for ATS systems.", ACCENT_BLUE),
        ("Blind Applications", "Job seekers apply without knowing\nwhether their profile actually\nmatches the job requirements.", ACCENT_PURPLE),
        ("Manual Comparison", "Comparing resume vs JD manually\nis time-consuming, error-prone\nand often incomplete.", ACCENT_RED),
        ("No Guidance", "Generic career advice is not\nuseful. Users need personalized,\nrole-specific recommendations.", ACCENT_AMBER),
    ]

    for i, (title, desc, color) in enumerate(discoveries):
        x = Inches(0.5) + i * Inches(3.15)
        y = Inches(2.2)

        card = add_card(slide, x, y, Inches(2.95), Inches(2.5))
        add_icon_circle(slide, x + Inches(0.2), y + Inches(0.2), Inches(0.5), color, str(i + 1))
        add_text_box(slide, x + Inches(0.85), y + Inches(0.25), Inches(1.9), Inches(0.35),
                     title, font_size=16, bold=True, color=WHITE)
        add_text_box(slide, x + Inches(0.2), y + Inches(0.85), Inches(2.55), Inches(1.5),
                     desc, font_size=12, color=SUBTLE_GRAY)

    # Research section
    add_accent_line(slide, Inches(0.5), Inches(5.0), Inches(12.3), CARD_BORDER)

    add_text_box(slide, Inches(0.5), Inches(5.15), Inches(4), Inches(0.4),
                 "Our Research Insights", font_size=20, bold=True, color=WHITE)

    research_items = [
        "70%+ job applications are rejected by ATS before a human ever reads them",
        "Most candidates don't know which skills are missing from their resume",
        "Interview preparation is often generic and not tailored to specific role gaps",
        "Recruiters spend ~7 seconds scanning a resume — clarity and keyword match are critical",
    ]

    for i, item in enumerate(research_items):
        y = Inches(5.65) + i * Inches(0.38)
        add_icon_circle(slide, Inches(0.6), y + Inches(0.04), Inches(0.15), ACCENT_CYAN)
        add_text_box(slide, Inches(0.9), y, Inches(11), Inches(0.35),
                     item, font_size=12, color=SUBTLE_GRAY)

    add_footer(slide)


def slide_metric2_problem(prs):
    """Slide 3: Metric 2 – Problem Statement"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_dark_bg(slide)

    add_metric_badge(slide, Inches(0.5), Inches(0.3), "Metric 2  |  Problem Statement")

    add_text_box(slide, Inches(0.5), Inches(0.9), Inches(12), Inches(0.55),
                 "Define the Problem",
                 font_size=28, bold=True, color=WHITE)

    add_text_box(slide, Inches(0.5), Inches(1.4), Inches(10), Inches(0.4),
                 "From User Insights to a Clear Problem Statement",
                 font_size=15, color=LIGHT_GRAY)

    # 5W Analysis cards
    five_w = [
        ("WHO?", "Students, freshers, and working\nprofessionals seeking jobs", ACCENT_BLUE),
        ("WHAT?", "Difficulty understanding resume-to-job\nalignment and identifying skill gaps", ACCENT_PURPLE),
        ("WHERE?", "Job portals, LinkedIn, company\ncareer pages, campus placements", ACCENT_CYAN),
        ("WHEN?", "During job search and before\napplying or preparing for interviews", ACCENT_GREEN),
        ("WHY?", "Existing tools give generic advice;\nno personalized, AI-driven analysis", ACCENT_AMBER),
    ]

    for i, (label, desc, color) in enumerate(five_w):
        x = Inches(0.5) + i * Inches(2.5)
        y = Inches(2.0)
        card = add_card(slide, x, y, Inches(2.3), Inches(1.8))
        add_badge(slide, x + Inches(0.15), y + Inches(0.15), label, bg_color=color, width=Inches(1.1))
        add_text_box(slide, x + Inches(0.15), y + Inches(0.7), Inches(2.0), Inches(1.0),
                     desc, font_size=11, color=SUBTLE_GRAY)

    # Final Problem Statement (highlighted)
    add_accent_line(slide, Inches(0.5), Inches(4.1), Inches(12.3), ACCENT_BLUE)

    add_text_box(slide, Inches(0.5), Inches(4.3), Inches(4), Inches(0.4),
                 "Final Problem Statement", font_size=20, bold=True, color=WHITE)

    # Problem statement card
    stmt_card = add_card(slide, Inches(0.5), Inches(4.85), Inches(12.3), Inches(1.6),
                          bg_color=RGBColor(0x15, 0x23, 0x3A), border_color=ACCENT_BLUE)

    add_text_box(slide, Inches(0.8), Inches(5.0), Inches(11.7), Inches(1.3),
                 "Job seekers often do not know whether their resume is suitable for a particular "
                 "job role. They may apply blindly without understanding the missing skills, resume "
                 "gaps, interview expectations, or their overall chance of selection.\n\n"
                 "Manual comparison of resume vs. job description is time-consuming, error-prone, "
                 "and misses critical ATS optimization opportunities.",
                 font_size=14, color=SUBTLE_GRAY)

    # Key insight
    add_text_box(slide, Inches(0.5), Inches(6.6), Inches(12.3), Inches(0.4),
                 "Key Insight:  Students don't need another resume checker — they need a personalized AI career mentor.",
                 font_size=13, bold=True, color=ACCENT_CYAN, alignment=PP_ALIGN.CENTER)

    add_footer(slide)


def slide_metric3_brainstorm(prs):
    """Slide 4: Metric 3 – Brainstorm & Prioritize"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_dark_bg(slide)

    add_metric_badge(slide, Inches(0.5), Inches(0.3), "Metric 3  |  Brainstorm & Prioritize")

    add_text_box(slide, Inches(0.5), Inches(0.9), Inches(12), Inches(0.55),
                 "From Problem to Possible Solutions",
                 font_size=28, bold=True, color=WHITE)

    add_text_box(slide, Inches(0.5), Inches(1.4), Inches(10), Inches(0.4),
                 "We did NOT jump directly to Career Mentor AI. We explored multiple ideas.",
                 font_size=14, color=LIGHT_GRAY)

    # Explored ideas
    ideas = [
        ("01", "Simple ATS\nKeyword Checker", "Match keywords\nbetween resume & JD", ACCENT_BLUE),
        ("02", "Resume Score\nCalculator", "Give a numerical\nscore to resumes", ACCENT_PURPLE),
        ("03", "AI Resume\nRewriter", "Auto-rewrite resume\nfor each job", ACCENT_CYAN),
        ("04", "Skill Gap\nDashboard", "Visualize skill gaps\nwith charts", ACCENT_GREEN),
        ("05", "Career Path\nChatbot", "Conversational career\nguidance via chat", ACCENT_AMBER),
        ("06", "AI Career Mentor\nwith Skill Analysis", "Complete AI-powered\ncareer intelligence", ACCENT_BLUE),
    ]

    for i, (num, title, desc, color) in enumerate(ideas):
        col = i % 3
        row = i // 3
        x = Inches(0.5) + col * Inches(4.15)
        y = Inches(2.0) + row * Inches(1.65)
        card = add_card(slide, x, y, Inches(3.95), Inches(1.45))

        # Highlight the chosen solution
        if i == 5:
            card.fill.fore_color.rgb = RGBColor(0x15, 0x23, 0x3A)
            card.line.color.rgb = ACCENT_BLUE

        add_icon_circle(slide, x + Inches(0.15), y + Inches(0.15), Inches(0.45), color, num)
        add_text_box(slide, x + Inches(0.7), y + Inches(0.1), Inches(1.8), Inches(0.65),
                     title, font_size=14, bold=True, color=WHITE)
        add_text_box(slide, x + Inches(0.7), y + Inches(0.75), Inches(3.0), Inches(0.55),
                     desc, font_size=11, color=SUBTLE_GRAY)

    # Selected indicator
    add_badge(slide, Inches(9.7), Inches(3.5), "SELECTED", bg_color=ACCENT_GREEN, width=Inches(1.5))

    # Prioritization criteria
    add_accent_line(slide, Inches(0.5), Inches(5.5), Inches(12.3), CARD_BORDER)

    add_text_box(slide, Inches(0.5), Inches(5.65), Inches(4), Inches(0.4),
                 "Prioritization Criteria", font_size=18, bold=True, color=WHITE)

    criteria = [
        ("User Value", "Solves a real, widespread need for job seekers"),
        ("Feasibility", "Achievable with FastAPI + LangChain + Groq LLM stack"),
        ("Innovation", "AI-driven personalized analysis, not generic advice"),
        ("Impact", "Improves career outcomes and interview readiness"),
    ]

    for i, (label, desc) in enumerate(criteria):
        x = Inches(0.5) + i * Inches(3.15)
        y = Inches(6.15)
        add_badge(slide, x, y, label, bg_color=ACCENT_BLUE, width=Inches(1.5))
        add_text_box(slide, x, y + Inches(0.45), Inches(2.8), Inches(0.4),
                     desc, font_size=11, color=SUBTLE_GRAY)

    add_footer(slide)


def slide_metric4_journey(prs):
    """Slide 5: Customer Journey"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_dark_bg(slide)

    add_metric_badge(slide, Inches(0.5), Inches(0.3), "Metric 4  |  Customer Journey")

    add_text_box(slide, Inches(0.5), Inches(0.9), Inches(12), Inches(0.55),
                 "Understanding the User Experience",
                 font_size=28, bold=True, color=WHITE)

    add_text_box(slide, Inches(0.5), Inches(1.4), Inches(10), Inches(0.5),
                 '"I want to know if my resume is good enough for this job before I apply."',
                 font_size=14, color=LIGHT_GRAY, font_name="Calibri")

    # Journey steps
    steps = [
        ("01", "Discover", "User finds the\nCareer Mentor AI\nplatform", ACCENT_BLUE),
        ("02", "Input JD", "Pastes the target\njob description\nfrom any portal", ACCENT_PURPLE),
        ("03", "Upload Resume", "Pastes resume text\nor uploads a PDF\nfile", ACCENT_CYAN),
        ("04", "Configure", "Selects AI model,\nanalysis depth &\ncreativity level", ACCENT_GREEN),
        ("05", "AI Analysis", "Groq LLM performs\ndeep semantic\nskill-gap analysis", ACCENT_AMBER),
        ("06", "View Results", "Gets match score,\nskills matrix &\nrecommendations", ACCENT_RED),
        ("07", "Improve", "Follows action\nroadmap & preps\nfor interviews", ACCENT_BLUE),
    ]

    for i, (num, title, desc, color) in enumerate(steps):
        x = Inches(0.3) + i * Inches(1.82)
        y = Inches(2.1)

        # Arrow connector (except last)
        if i < len(steps) - 1:
            arrow = slide.shapes.add_shape(MSO_SHAPE.RIGHT_ARROW,
                                            x + Inches(1.6), y + Inches(0.7),
                                            Inches(0.35), Inches(0.2))
            arrow.fill.solid()
            arrow.fill.fore_color.rgb = CARD_BORDER
            arrow.line.fill.background()

        card = add_card(slide, x, y, Inches(1.65), Inches(2.0))
        add_icon_circle(slide, x + Inches(0.55), y + Inches(0.15), Inches(0.5), color, num)
        add_text_box(slide, x + Inches(0.1), y + Inches(0.75), Inches(1.45), Inches(0.35),
                     title, font_size=13, bold=True, color=WHITE, alignment=PP_ALIGN.CENTER)
        add_text_box(slide, x + Inches(0.1), y + Inches(1.1), Inches(1.45), Inches(0.85),
                     desc, font_size=10, color=SUBTLE_GRAY, alignment=PP_ALIGN.CENTER)

    # Pain Points & Opportunities
    add_accent_line(slide, Inches(0.5), Inches(4.4), Inches(12.3), CARD_BORDER)

    # Two columns
    add_text_box(slide, Inches(0.5), Inches(4.6), Inches(5), Inches(0.4),
                 "User Pain Points", font_size=18, bold=True, color=ACCENT_RED)

    pain_points = [
        "Don't know which skills are missing from resume",
        "ATS rejects applications before humans read them",
        "No idea how to improve resume for specific roles",
        "Interview prep is generic, not role-specific",
    ]
    add_bullet_items(slide, Inches(0.7), Inches(5.1), Inches(5.5), pain_points, font_size=12)

    add_text_box(slide, Inches(7.0), Inches(4.6), Inches(5.5), Inches(0.4),
                 "Career Mentor AI Opportunities", font_size=18, bold=True, color=ACCENT_GREEN)

    opportunities = [
        "Show matched, missing & extra skills instantly",
        "Provide ATS-optimized recommendations",
        "Give personalized improvement roadmap",
        "Generate role-specific interview questions",
    ]
    add_bullet_items(slide, Inches(7.2), Inches(5.1), Inches(5.5), opportunities, font_size=12)

    add_footer(slide)


def slide_solution_overview(prs):
    """Slide 6: Our Solution — Overview"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_dark_bg(slide)

    add_metric_badge(slide, Inches(0.5), Inches(0.3), "Our Solution  |  Overview")

    add_text_box(slide, Inches(0.5), Inches(0.9), Inches(12), Inches(0.55),
                 "Personalized Career Mentor AI — What It Does",
                 font_size=28, bold=True, color=WHITE)

    add_text_box(slide, Inches(0.5), Inches(1.5), Inches(11), Inches(0.7),
                 "An AI-powered web application that compares a user's resume with a target job description. "
                 "It tells the user which skills already match, which skills are missing, and provides actionable "
                 "improvement recommendations — all personalized to the specific role.",
                 font_size=14, color=SUBTLE_GRAY)

    # Feature cards - 3x2 grid
    features = [
        ("Match Score", "Overall percentage showing how closely\nresume aligns with the target job role", ACCENT_BLUE, "55%"),
        ("Skills Matrix", "Categorized view of matched, missing,\nand extra/transferable skills", ACCENT_GREEN, "20+"),
        ("AI Recommendations", "Personalized, actionable suggestions\nto close skill gaps effectively", ACCENT_PURPLE, "6+"),
        ("Interview Prep", "Role-specific interview questions based\non detected gaps and requirements", ACCENT_CYAN, "10+"),
        ("Action Roadmap", "Prioritized next steps to maximize\ninterview callback rates", ACCENT_AMBER, "5+"),
        ("Chrome Extension", "One-click analysis of LinkedIn job\npostings with saved resume", ACCENT_RED, "1-Click"),
    ]

    for i, (title, desc, color, stat) in enumerate(features):
        col = i % 3
        row = i // 3
        x = Inches(0.5) + col * Inches(4.15)
        y = Inches(2.5) + row * Inches(2.15)

        card = add_card(slide, x, y, Inches(3.95), Inches(1.95))

        # Stat number
        add_text_box(slide, x + Inches(0.2), y + Inches(0.15), Inches(1.2), Inches(0.5),
                     stat, font_size=28, bold=True, color=color)

        # Title
        add_text_box(slide, x + Inches(0.2), y + Inches(0.7), Inches(3.5), Inches(0.35),
                     title, font_size=16, bold=True, color=WHITE)

        # Description
        add_text_box(slide, x + Inches(0.2), y + Inches(1.1), Inches(3.5), Inches(0.7),
                     desc, font_size=12, color=SUBTLE_GRAY)

    add_footer(slide)


def slide_tech_requirements(prs):
    """Slide 7: Metric 5 – Technical Requirements & Architecture"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_dark_bg(slide)

    add_metric_badge(slide, Inches(0.5), Inches(0.3), "Metric 5  |  Technical Requirements")

    add_text_box(slide, Inches(0.5), Inches(0.9), Inches(12), Inches(0.55),
                 "System Architecture & Tech Stack",
                 font_size=28, bold=True, color=WHITE)

    # Architecture flow — Left side
    add_text_box(slide, Inches(0.5), Inches(1.6), Inches(6), Inches(0.4),
                 "System Flow", font_size=18, bold=True, color=WHITE)

    flow_steps = [
        ("User Input", "Job Description + Resume (text/PDF)", ACCENT_BLUE),
        ("Frontend (Next.js)", "React UI with interactive components", ACCENT_PURPLE),
        ("API Layer (FastAPI)", "REST endpoints, PDF extraction, CORS", ACCENT_CYAN),
        ("AI Engine (LangChain)", "Prompt engineering + Groq LLM (Llama 3)", ACCENT_GREEN),
        ("Structured Output", "JSON analysis with Pydantic validation", ACCENT_AMBER),
        ("Result Display", "Match score, skills matrix, roadmap", ACCENT_RED),
    ]

    for i, (title, desc, color) in enumerate(flow_steps):
        y = Inches(2.1) + i * Inches(0.82)
        # Arrow
        if i < len(flow_steps) - 1:
            arrow = slide.shapes.add_shape(MSO_SHAPE.DOWN_ARROW,
                                            Inches(0.85), y + Inches(0.55),
                                            Inches(0.2), Inches(0.25))
            arrow.fill.solid()
            arrow.fill.fore_color.rgb = CARD_BORDER
            arrow.line.fill.background()

        card = add_card(slide, Inches(0.5), y, Inches(6.0), Inches(0.6))
        add_icon_circle(slide, Inches(0.65), y + Inches(0.08), Inches(0.4), color, str(i + 1))
        add_text_box(slide, Inches(1.15), y + Inches(0.05), Inches(2.2), Inches(0.3),
                     title, font_size=13, bold=True, color=WHITE)
        add_text_box(slide, Inches(3.3), y + Inches(0.08), Inches(3.0), Inches(0.3),
                     desc, font_size=11, color=SUBTLE_GRAY)

    # Tech Stack — Right side
    add_text_box(slide, Inches(7.0), Inches(1.6), Inches(6), Inches(0.4),
                 "Technology Stack", font_size=18, bold=True, color=WHITE)

    tech_categories = [
        ("Frontend", ["Next.js (React)", "CSS Animations", "Interactive Charts", "Responsive UI"], ACCENT_BLUE),
        ("Backend", ["FastAPI (Python)", "Pydantic Models", "PyPDF2", "Uvicorn Server"], ACCENT_GREEN),
        ("AI / ML", ["LangChain Framework", "Groq Cloud LLM", "Llama 3.3 (70B)", "JSON Output Parser"], ACCENT_PURPLE),
        ("DevOps", ["Vercel (Frontend)", "Azure App Service", "GitHub Actions CI/CD", "Docker"], ACCENT_CYAN),
        ("Extension", ["Chrome Manifest V3", "LinkedIn Content Script", "Local Storage API", "Background Workers"], ACCENT_AMBER),
    ]

    for i, (cat, items, color) in enumerate(tech_categories):
        y = Inches(2.1) + i * Inches(1.05)
        card = add_card(slide, Inches(7.0), y, Inches(5.8), Inches(0.88))
        add_badge(slide, Inches(7.15), y + Inches(0.08), cat, bg_color=color, width=Inches(1.3))

        for j, item in enumerate(items):
            x = Inches(8.6) + j * Inches(1.35)
            add_text_box(slide, x, y + Inches(0.5), Inches(1.3), Inches(0.3),
                         f"• {item}", font_size=9, color=SUBTLE_GRAY)

    add_footer(slide)


def slide_modeling(prs):
    """Slide 8: Metric 5C / 6 – Interpretation & Modeling"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_dark_bg(slide)

    add_metric_badge(slide, Inches(0.5), Inches(0.3), "Metric 5C/6  |  Interpretation & Modeling")

    add_text_box(slide, Inches(0.5), Inches(0.9), Inches(12), Inches(0.55),
                 "Turning Requirements into a System Model",
                 font_size=28, bold=True, color=WHITE)

    # Three model cards side by side
    models = [
        ("User Model", "Representing the end user\nand their key attributes", [
            "Resume Text / PDF Upload",
            "Target Job Description",
            "Preferred AI Model",
            "Analysis Depth Level",
            "Creativity Temperature",
        ], ACCENT_BLUE),
        ("Application Model", "How the system components\nwork together", [
            "Next.js Frontend UI",
            "FastAPI REST Backend",
            "LangChain AI Pipeline",
            "Groq LLM Integration",
            "Chrome Extension Bridge",
        ], ACCENT_PURPLE),
        ("Data Model", "Key data entities and\ntheir relationships", [
            "AnalysisResult (Pydantic)",
            "Skills: matched/missing/extra",
            "Match Score (0-100%)",
            "Recommendations Array",
            "Interview Questions List",
        ], ACCENT_GREEN),
    ]

    for i, (title, subtitle, items, color) in enumerate(models):
        x = Inches(0.5) + i * Inches(4.2)
        y = Inches(1.7)

        card = add_card(slide, x, y, Inches(3.95), Inches(4.0))
        add_icon_circle(slide, x + Inches(1.55), y + Inches(0.2), Inches(0.6), color, str(i + 1))

        add_text_box(slide, x + Inches(0.15), y + Inches(0.9), Inches(3.65), Inches(0.35),
                     title, font_size=18, bold=True, color=WHITE, alignment=PP_ALIGN.CENTER)

        add_text_box(slide, x + Inches(0.15), y + Inches(1.3), Inches(3.65), Inches(0.5),
                     subtitle, font_size=11, color=LIGHT_GRAY, alignment=PP_ALIGN.CENTER)

        for j, item in enumerate(items):
            iy = y + Inches(1.85) + j * Inches(0.38)
            add_icon_circle(slide, x + Inches(0.3), iy + Inches(0.06), Inches(0.12), color)
            add_text_box(slide, x + Inches(0.55), iy, Inches(3.2), Inches(0.35),
                         item, font_size=12, color=SUBTLE_GRAY)

    # Key Message
    add_accent_line(slide, Inches(0.5), Inches(5.95), Inches(12.3), CARD_BORDER)

    add_text_box(slide, Inches(0.5), Inches(6.15), Inches(12.3), Inches(0.5),
                 "Models help us translate user requirements into an understandable representation of the proposed system.",
                 font_size=14, bold=True, color=ACCENT_CYAN, alignment=PP_ALIGN.CENTER)

    add_text_box(slide, Inches(0.5), Inches(6.6), Inches(12.3), Inches(0.4),
                 "User Model  →  Application Model  →  Data Model",
                 font_size=16, bold=True, color=WHITE, alignment=PP_ALIGN.CENTER)

    add_footer(slide)


def slide_screenshots(prs):
    """Slide 9: Live Application Screenshots"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_dark_bg(slide)

    add_metric_badge(slide, Inches(0.5), Inches(0.3), "Live Demo  |  Application Screenshots")

    add_text_box(slide, Inches(0.5), Inches(0.9), Inches(12), Inches(0.55),
                 "Application Interface — Resume Matcher AI",
                 font_size=28, bold=True, color=WHITE)

    add_text_box(slide, Inches(0.5), Inches(1.5), Inches(10), Inches(0.4),
                 "Modern, responsive UI with real-time AI analysis, interactive skill charts, and detailed reports",
                 font_size=14, color=LIGHT_GRAY)

    # Add screenshot if available
    if os.path.exists(SCREENSHOT_1):
        try:
            slide.shapes.add_picture(SCREENSHOT_1, Inches(1.0), Inches(2.1), Inches(11.3), Inches(4.5))
        except Exception:
            pass

    # If no screenshot, add placeholder descriptions
    if not os.path.exists(SCREENSHOT_1):
        screenshot_labels = [
            ("Hero Landing Page", "Match your resume to any dream job\nwith AI-powered skill gap intelligence", ACCENT_BLUE),
            ("Skill Gap Audit", "Matched / Missing / Extra skills\nwith overall match score percentage", ACCENT_GREEN),
            ("Skills Breakdown Matrix", "Categorized skill tags with color-coded\nstatus: matched, missing, transferable", ACCENT_PURPLE),
            ("Action Roadmap & Interview Prep", "Prioritized improvement steps and\nrole-specific interview questions", ACCENT_CYAN),
        ]

        for i, (title, desc, color) in enumerate(screenshot_labels):
            col = i % 2
            row = i // 2
            x = Inches(0.5) + col * Inches(6.4)
            y = Inches(2.1) + row * Inches(2.4)

            card = add_card(slide, x, y, Inches(6.2), Inches(2.2))
            add_icon_circle(slide, x + Inches(0.3), y + Inches(0.3), Inches(0.6), color, str(i + 1))
            add_text_box(slide, x + Inches(1.1), y + Inches(0.25), Inches(4.8), Inches(0.4),
                         title, font_size=18, bold=True, color=WHITE)
            add_text_box(slide, x + Inches(1.1), y + Inches(0.75), Inches(4.8), Inches(0.5),
                         desc, font_size=13, color=SUBTLE_GRAY)
            add_text_box(slide, x + Inches(0.3), y + Inches(1.5), Inches(5.5), Inches(0.5),
                         "[ Screenshot placeholder — add actual screenshot here ]",
                         font_size=11, color=LIGHT_GRAY, alignment=PP_ALIGN.CENTER)
    else:
        add_text_box(slide, Inches(0.5), Inches(6.7), Inches(12.3), Inches(0.3),
                     "Live deployment:  career-mentor-ai.vercel.app",
                     font_size=12, color=ACCENT_CYAN, alignment=PP_ALIGN.CENTER)

    add_footer(slide)


def slide_chrome_extension(prs):
    """Slide 10: Chrome Extension Feature"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_dark_bg(slide)

    add_metric_badge(slide, Inches(0.5), Inches(0.3), "Feature Highlight  |  Chrome Extension")

    add_text_box(slide, Inches(0.5), Inches(0.9), Inches(12), Inches(0.55),
                 "LinkedIn Job Analysis — Chrome Extension",
                 font_size=28, bold=True, color=WHITE)

    add_text_box(slide, Inches(0.5), Inches(1.5), Inches(10), Inches(0.5),
                 "Analyze LinkedIn job postings instantly while browsing — one-click skill gap analysis "
                 "with your saved resume.",
                 font_size=14, color=LIGHT_GRAY)

    # Extension features
    ext_features = [
        ("Auto-Detect", "Automatically detects LinkedIn\njob listing pages and extracts\njob title & description", ACCENT_BLUE),
        ("One-Click Analysis", "Upload resume once, analyze\nmultiple jobs instantly with\na single click", ACCENT_GREEN),
        ("Privacy First", "Resume stored locally in Chrome\nstorage — sent only to your\nconfigured backend", ACCENT_PURPLE),
        ("Export Reports", "Download analysis reports\nas JSON files for offline\nreference and tracking", ACCENT_CYAN),
    ]

    for i, (title, desc, color) in enumerate(ext_features):
        x = Inches(0.5) + i * Inches(3.15)
        y = Inches(2.3)

        card = add_card(slide, x, y, Inches(2.95), Inches(2.5))
        add_icon_circle(slide, x + Inches(1.1), y + Inches(0.2), Inches(0.55), color, str(i + 1))
        add_text_box(slide, x + Inches(0.15), y + Inches(0.85), Inches(2.65), Inches(0.35),
                     title, font_size=16, bold=True, color=WHITE, alignment=PP_ALIGN.CENTER)
        add_text_box(slide, x + Inches(0.15), y + Inches(1.25), Inches(2.65), Inches(1.1),
                     desc, font_size=12, color=SUBTLE_GRAY, alignment=PP_ALIGN.CENTER)

    # Technical details
    add_accent_line(slide, Inches(0.5), Inches(5.1), Inches(12.3), CARD_BORDER)

    add_text_box(slide, Inches(0.5), Inches(5.3), Inches(6), Inches(0.4),
                 "Extension Architecture", font_size=18, bold=True, color=WHITE)

    ext_tech = [
        "Chrome Manifest V3 with background service worker",
        "Content script for LinkedIn DOM extraction",
        "Popup UI with resume upload, analysis, and history",
        "Connects to FastAPI backend via dedicated /api/extension endpoints",
        "CORS-enabled for chrome-extension:// origins",
    ]
    add_bullet_items(slide, Inches(0.7), Inches(5.8), Inches(11), ext_tech, font_size=12)

    add_footer(slide)


def slide_key_results(prs):
    """Slide 11: Key Results & Analysis Output"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_dark_bg(slide)

    add_metric_badge(slide, Inches(0.5), Inches(0.3), "Key Results  |  Analysis Output")

    add_text_box(slide, Inches(0.5), Inches(0.9), Inches(12), Inches(0.55),
                 "What the AI Analysis Provides",
                 font_size=28, bold=True, color=WHITE)

    # Result sections in grid
    results = [
        ("Overall Match Score", "55%", "Quantitative resume match percentage\nshowing alignment with target role", ACCENT_BLUE),
        ("Matched Skills", "7", "Skills present in both the resume\nand the job description", ACCENT_GREEN),
        ("Missing Skills", "7", "Required skills from JD that are\nnot found in the resume", ACCENT_RED),
        ("Extra Skills", "6", "Valuable transferable skills the\ncandidate brings beyond JD", ACCENT_AMBER),
    ]

    for i, (title, value, desc, color) in enumerate(results):
        x = Inches(0.5) + i * Inches(3.15)
        y = Inches(1.7)

        card = add_card(slide, x, y, Inches(2.95), Inches(1.6))
        add_text_box(slide, x + Inches(0.2), y + Inches(0.1), Inches(2.55), Inches(0.5),
                     value, font_size=36, bold=True, color=color, alignment=PP_ALIGN.CENTER)
        add_text_box(slide, x + Inches(0.1), y + Inches(0.6), Inches(2.75), Inches(0.3),
                     title, font_size=14, bold=True, color=WHITE, alignment=PP_ALIGN.CENTER)
        add_text_box(slide, x + Inches(0.1), y + Inches(0.95), Inches(2.75), Inches(0.55),
                     desc, font_size=10, color=SUBTLE_GRAY, alignment=PP_ALIGN.CENTER)

    # Additional analysis sections
    add_accent_line(slide, Inches(0.5), Inches(3.6), Inches(12.3), CARD_BORDER)

    # Left column - Strengths
    add_text_box(slide, Inches(0.5), Inches(3.8), Inches(6), Inches(0.4),
                 "Key Strengths Identified", font_size=18, bold=True, color=ACCENT_GREEN)

    strengths = [
        "Proven ability to design and deploy end-to-end RAG pipelines",
        "Hands-on expertise with PyTorch and Llama-3 models",
        "Experience integrating LangChain for prompt management",
        "Implementation of vector search using ChromaDB",
        "Backend development with FastAPI for AI services",
    ]

    for i, s in enumerate(strengths):
        add_numbered_item(slide, Inches(0.7), Inches(4.3) + i * Inches(0.38), i + 1, s,
                          width=Inches(5.2), num_color=ACCENT_GREEN)

    # Right column - Improvements
    add_text_box(slide, Inches(7.0), Inches(3.8), Inches(6), Inches(0.4),
                 "Improvement Opportunities", font_size=18, bold=True, color=ACCENT_AMBER)

    improvements = [
        "Acquire experience with Pinecone or comparable vector stores",
        "Develop fine-tuning workflows for LLMs (LoRA, PEFT)",
        "Practice systematic prompt engineering & optimization",
        "Learn async task queue frameworks (Celery, RabbitMQ)",
        "Study evaluation metrics like BLEU, ROUGE, BERTScore",
    ]

    for i, s in enumerate(improvements):
        add_numbered_item(slide, Inches(7.2), Inches(4.3) + i * Inches(0.38), i + 1, s,
                          width=Inches(5.2), num_color=ACCENT_AMBER)

    add_footer(slide)


def slide_interview_roadmap(prs):
    """Slide 12: Action Roadmap & Interview Preparation"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_dark_bg(slide)

    add_metric_badge(slide, Inches(0.5), Inches(0.3), "AI Output  |  Roadmap & Interview Prep")

    add_text_box(slide, Inches(0.5), Inches(0.9), Inches(12), Inches(0.55),
                 "Prioritized Action Roadmap & Interview Preparation",
                 font_size=28, bold=True, color=WHITE)

    # Left - Roadmap
    add_text_box(slide, Inches(0.5), Inches(1.6), Inches(6), Inches(0.4),
                 "Next Action Roadmap", font_size=20, bold=True, color=ACCENT_PURPLE)
    add_text_box(slide, Inches(0.5), Inches(2.0), Inches(6), Inches(0.3),
                 "Tactical changes to maximize interview callback rates",
                 font_size=12, color=LIGHT_GRAY)

    roadmap = [
        "Complete a hands-on project fine-tuning Llama-3\non a domain-specific dataset using PEFT/LoRA",
        "Add Pinecone vector database to tech stack and\nbuild a small retrieval augmented demo",
        "Implement an async task queue (e.g., Celery with\nRedis) for background processing of LLM requests",
        "Create a systematic prompt optimization workflow,\nmeasuring performance with ROUGE or BLEU",
        "Study and apply token-cost analysis tools\n(e.g., tiktoken) to reduce API usage",
        "Include highest degree or equivalent industry\ncertifications to satisfy education requirements",
    ]

    for i, item in enumerate(roadmap):
        y = Inches(2.45) + i * Inches(0.75)
        card = add_card(slide, Inches(0.5), y, Inches(6.0), Inches(0.65))

        # Colored number
        circle_color = [ACCENT_BLUE, ACCENT_GREEN, ACCENT_PURPLE, ACCENT_CYAN, ACCENT_AMBER, ACCENT_RED][i % 6]
        add_icon_circle(slide, Inches(0.65), y + Inches(0.1), Inches(0.4), circle_color, str(i + 1))
        add_text_box(slide, Inches(1.2), y + Inches(0.05), Inches(5.1), Inches(0.55),
                     item, font_size=11, color=SUBTLE_GRAY)

    # Right - Interview Questions
    add_text_box(slide, Inches(7.0), Inches(1.6), Inches(6), Inches(0.4),
                 "Tailored Interview Questions", font_size=20, bold=True, color=ACCENT_CYAN)
    add_text_box(slide, Inches(7.0), Inches(2.0), Inches(6), Inches(0.3),
                 "Likely technical and situational questions based on gaps",
                 font_size=12, color=LIGHT_GRAY)

    questions = [
        "Describe how you would construct a RAG pipeline\nusing LangChain, Llama-3, and a vector database.",
        "Explain the steps and considerations for fine-tuning\na Llama model on a specialized corpus.",
        "How do you perform prompt engineering and what\nmetrics would you use to evaluate effectiveness?",
        "What async task queue systems have you used, and\nhow would you integrate them with FastAPI?",
        "How would you design a scalable LLM serving\ninfrastructure to handle concurrent requests?",
        "Describe your approach to evaluating generative\nmodel outputs using BLEU, ROUGE, or BERTScore.",
    ]

    for i, q in enumerate(questions):
        y = Inches(2.45) + i * Inches(0.75)
        card = add_card(slide, Inches(7.0), y, Inches(5.8), Inches(0.65))
        add_icon_circle(slide, Inches(7.15), y + Inches(0.1), Inches(0.4), ACCENT_CYAN, str(i + 1))
        add_text_box(slide, Inches(7.7), y + Inches(0.05), Inches(4.9), Inches(0.55),
                     q, font_size=11, color=SUBTLE_GRAY)

    add_footer(slide)


def slide_deployment(prs):
    """Slide 13: Deployment & DevOps"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_dark_bg(slide)

    add_metric_badge(slide, Inches(0.5), Inches(0.3), "Deployment  |  CI/CD & Infrastructure")

    add_text_box(slide, Inches(0.5), Inches(0.9), Inches(12), Inches(0.55),
                 "Deployment Architecture & DevOps Pipeline",
                 font_size=28, bold=True, color=WHITE)

    # Deployment cards
    deploy_items = [
        ("Frontend", "Vercel", "Automatic deployments from GitHub\nmain branch. Global CDN with edge\ncaching for optimal performance.", ACCENT_BLUE,
         ["Next.js SSR/SSG", "Automatic HTTPS", "Preview Deployments", "Edge Network"]),
        ("Backend", "Azure App Service", "Docker container deployed via GitHub\nActions CI/CD. Auto-scaling with\nApp Service Plan.", ACCENT_GREEN,
         ["FastAPI + Uvicorn", "Docker Container", "App Settings (env)", "Health Monitoring"]),
        ("AI Engine", "Groq Cloud", "Ultra-fast LLM inference with Llama 3.3\n70B model. Sub-second response times\nfor analysis queries.", ACCENT_PURPLE,
         ["Llama 3.3 70B", "<500ms Inference", "JSON Mode", "Rate Limiting"]),
        ("Extension", "Chrome Web Store", "Manifest V3 extension distributed\nvia Chrome Web Store or manual\ninstallation (developer mode).", ACCENT_CYAN,
         ["Manifest V3", "Service Worker", "Content Scripts", "Local Storage"]),
    ]

    for i, (title, platform, desc, color, details) in enumerate(deploy_items):
        x = Inches(0.5) + i * Inches(3.15)
        y = Inches(1.7)

        card = add_card(slide, x, y, Inches(2.95), Inches(4.0))
        add_badge(slide, x + Inches(0.15), y + Inches(0.15), title, bg_color=color, width=Inches(1.3))
        add_text_box(slide, x + Inches(0.15), y + Inches(0.65), Inches(2.65), Inches(0.35),
                     platform, font_size=16, bold=True, color=WHITE)
        add_text_box(slide, x + Inches(0.15), y + Inches(1.05), Inches(2.65), Inches(1.0),
                     desc, font_size=11, color=SUBTLE_GRAY)

        for j, detail in enumerate(details):
            dy = y + Inches(2.3) + j * Inches(0.35)
            add_icon_circle(slide, x + Inches(0.25), dy + Inches(0.06), Inches(0.12), color)
            add_text_box(slide, x + Inches(0.5), dy, Inches(2.3), Inches(0.3),
                         detail, font_size=11, color=SUBTLE_GRAY)

    # CI/CD Pipeline
    add_accent_line(slide, Inches(0.5), Inches(5.95), Inches(12.3), CARD_BORDER)

    add_text_box(slide, Inches(0.5), Inches(6.15), Inches(4), Inches(0.4),
                 "CI/CD Pipeline (GitHub Actions)", font_size=16, bold=True, color=WHITE)

    pipeline_steps = ["Git Push", "Build & Test", "Docker Build", "Deploy to Azure", "Health Check"]
    for i, step in enumerate(pipeline_steps):
        x = Inches(0.5) + i * Inches(2.45)
        y = Inches(6.6)
        add_badge(slide, x, y, step, bg_color=CARD_BG, width=Inches(1.8))
        if i < len(pipeline_steps) - 1:
            arrow = slide.shapes.add_shape(MSO_SHAPE.RIGHT_ARROW,
                                            x + Inches(1.9), y + Inches(0.1),
                                            Inches(0.4), Inches(0.18))
            arrow.fill.solid()
            arrow.fill.fore_color.rgb = ACCENT_BLUE
            arrow.line.fill.background()

    add_footer(slide)


def slide_conclusion(prs):
    """Slide 14: Conclusion & Thank You"""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_dark_bg(slide)

    # Top accent bar
    add_gradient_bar(slide, Inches(0), Inches(0), SLIDE_W, Inches(0.06), ACCENT_BLUE, ACCENT_CYAN)

    add_badge(slide, Inches(5.0), Inches(0.8), "PROJECT SUMMARY", bg_color=ACCENT_PURPLE, width=Inches(3.3))

    add_text_box(slide, Inches(1.5), Inches(1.5), Inches(10.3), Inches(0.8),
                 "Personalized Career Mentor AI",
                 font_size=38, bold=True, color=WHITE, alignment=PP_ALIGN.CENTER)

    add_text_box(slide, Inches(1.5), Inches(2.2), Inches(10.3), Inches(0.5),
                 "Not just a resume checker — an AI-based career assistant",
                 font_size=18, color=ACCENT_CYAN, alignment=PP_ALIGN.CENTER)

    # Key achievements
    add_accent_line(slide, Inches(4.5), Inches(2.85), Inches(4.3), ACCENT_BLUE)

    achievements = [
        ("AI-Powered Analysis", "Deep semantic skill-gap analysis using\nGroq LLM + LangChain pipeline"),
        ("Personalized Guidance", "Role-specific recommendations, not\ngeneric career advice"),
        ("Complete Platform", "Web app + Chrome extension for\nseamless job search workflow"),
        ("Production Ready", "Deployed on Vercel + Azure with\nCI/CD and Docker containerization"),
    ]

    for i, (title, desc) in enumerate(achievements):
        col = i % 2
        row = i // 2
        x = Inches(1.5) + col * Inches(5.5)
        y = Inches(3.1) + row * Inches(1.4)

        card = add_card(slide, x, y, Inches(5.0), Inches(1.2))
        colors = [ACCENT_BLUE, ACCENT_GREEN, ACCENT_PURPLE, ACCENT_CYAN]
        add_icon_circle(slide, x + Inches(0.2), y + Inches(0.25), Inches(0.5), colors[i], str(i + 1))
        add_text_box(slide, x + Inches(0.85), y + Inches(0.15), Inches(3.8), Inches(0.35),
                     title, font_size=16, bold=True, color=WHITE)
        add_text_box(slide, x + Inches(0.85), y + Inches(0.5), Inches(3.8), Inches(0.6),
                     desc, font_size=12, color=SUBTLE_GRAY)

    # Thank you
    add_text_box(slide, Inches(1.5), Inches(6.0), Inches(10.3), Inches(0.6),
                 "Thank You!",
                 font_size=36, bold=True, color=WHITE, alignment=PP_ALIGN.CENTER)

    # Team footer
    add_accent_line(slide, Inches(4.0), Inches(6.6), Inches(5.3), CARD_BORDER)

    add_text_box(slide, Inches(1.5), Inches(6.75), Inches(10.3), Inches(0.35),
                 "Jatin Jangid  •  Nitin  •  Naina Vats  •  Ilma Chaudhary",
                 font_size=14, bold=True, color=LIGHT_GRAY, alignment=PP_ALIGN.CENTER)

    add_text_box(slide, Inches(1.5), Inches(7.05), Inches(10.3), Inches(0.3),
                 "KIET Group of Institutions  |  SmartBridge  |  AI Fundamentals & Python Programming",
                 font_size=11, color=LIGHT_GRAY, alignment=PP_ALIGN.CENTER)


# ═══════════════════════════════════════════════════════════
#                       MAIN
# ═══════════════════════════════════════════════════════════

def main():
    prs = Presentation()

    # Set widescreen 16:9
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    # Generate all slides
    slide_title(prs)                  # 1. Title / Cover
    slide_metric1_innovation(prs)     # 2. Metric 1: Innovation & Problem Solving
    slide_metric2_problem(prs)        # 3. Metric 2: Problem Statement
    slide_metric3_brainstorm(prs)     # 4. Metric 3: Brainstorm & Prioritize
    slide_metric4_journey(prs)        # 5. Metric 4: Customer Journey
    slide_solution_overview(prs)      # 6. Solution Overview
    slide_tech_requirements(prs)      # 7. Metric 5: Technical Requirements
    slide_modeling(prs)               # 8. Metric 5C/6: Interpretation & Modeling
    slide_screenshots(prs)            # 9. Application Screenshots
    slide_chrome_extension(prs)       # 10. Chrome Extension Feature
    slide_key_results(prs)            # 11. Key Results & Analysis Output
    slide_interview_roadmap(prs)      # 12. Action Roadmap & Interview Prep
    slide_deployment(prs)             # 13. Deployment & DevOps
    slide_conclusion(prs)             # 14. Conclusion & Thank You

    output_path = os.path.join(PROJ_DIR, "Career_Mentor_AI_MSE1_Presentation.pptx")
    prs.save(output_path)
    print(f"\nPresentation saved to: {output_path}")
    print(f"Total slides: {len(prs.slides)}")


if __name__ == "__main__":
    main()

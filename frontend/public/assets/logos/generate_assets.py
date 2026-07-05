import os
from PIL import Image, ImageDraw, ImageFont

def get_system_font(font_names, size):
    # Standard macOS font paths
    paths = [
        "/System/Library/Fonts/Helvetica.ttc",
        "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/Library/Fonts/Arial.ttf",
        "/System/Library/Fonts/SFNS.ttf",
        "/System/Library/Fonts/SFCompact.ttf",
        "/System/Library/Fonts/SFPro.ttf",
        "/System/Library/Fonts/Supplemental/Geneva.ttf"
    ]
    for name in font_names:
        paths.insert(0, f"/System/Library/Fonts/Supplemental/{name}.ttf")
        paths.insert(0, f"/Library/Fonts/{name}.ttf")
        paths.insert(0, f"/System/Library/Fonts/{name}.ttc")
    
    for p in paths:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                continue
    return ImageFont.load_default()

def draw_sparkle_polygon(draw, x_offset, y_offset, scale, color):
    # Base Sparkle 1 coordinates (24x24 viewBox scale)
    # Center is (12, 12). Points are Top: (12, 3), Right: (21, 12), Bottom: (12, 21), Left: (3, 12)
    # With bezier-like inner curves represented by 12 points
    pts1 = [
        (12, 3), (10.1, 8.8), (8.8, 10.1), 
        (3, 12), (8.8, 13.9), (10.1, 15.2), 
        (12, 21), (13.9, 15.2), (15.2, 13.9), 
        (21, 12), (15.2, 10.1), (13.9, 8.8)
    ]
    scaled_pts1 = [(x_offset + x * scale, y_offset + y * scale) for (x, y) in pts1]
    draw.polygon(scaled_pts1, fill=color)

    # Sparkle 2 (top left)
    pts2 = [
        (5, 3), (5.5, 4.8), (6.8, 5.3),
        (8.5, 6), (6.8, 6.7), (5.5, 7.2),
        (5, 9.5), (4.5, 7.2), (3.2, 6.7),
        (1.5, 6), (3.2, 5.3), (4.5, 4.8)
    ]
    scaled_pts2 = [(x_offset + x * scale, y_offset + y * scale) for (x, y) in pts2]
    draw.polygon(scaled_pts2, fill=color)

    # Sparkle 3 (bottom right)
    pts3 = [
        (19, 17), (19.5, 18.8), (20.8, 19.3),
        (22.5, 20), (20.8, 20.7), (19.5, 21.2),
        (19, 23.5), (18.5, 21.2), (17.2, 20.7),
        (15.5, 20), (17.2, 19.3), (18.5, 18.8)
    ]
    scaled_pts3 = [(x_offset + x * scale, y_offset + y * scale) for (x, y) in pts3]
    draw.polygon(scaled_pts3, fill=color)

def generate_gradient_image(width, height, c1, c2):
    gradient = Image.new("RGBA", (width, height))
    for y in range(height):
        for x in range(width):
            # Diagonal gradient interpolation
            t = (x + y) / (width + height)
            r = int(c1[0] + (c2[0] - c1[0]) * t)
            g = int(c1[1] + (c2[1] - c1[1]) * t)
            b = int(c1[2] + (c2[2] - c1[2]) * t)
            gradient.putpixel((x, y), (r, g, b, 255))
    return gradient

def generate_logo_icon(size=512, white_theme=False):
    logos_dir = os.path.dirname(os.path.abspath(__file__))
    source_path = os.path.join(logos_dir, "logo-icon.png")
    
    # Load the new transparent logo icon
    try:
        with Image.open(source_path) as img:
            # Create a transparent square container
            square = Image.new("RGBA", (size, size), (0, 0, 0, 0))
            # Resize keeping aspect ratio
            img_resized = img.copy()
            img_resized.thumbnail((size, size), Image.Resampling.LANCZOS)
            # Center the image
            x = (size - img_resized.size[0]) // 2
            y = (size - img_resized.size[1]) // 2
            square.paste(img_resized, (x, y), img_resized)
            return square
    except Exception as e:
        print("Fallback to old logo generation:", e)
        # Fallback to old sparkles generator if file not found
        img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        mask = Image.new("L", (size, size), 0)
        draw_mask = ImageDraw.Draw(mask)
        margin = size * 0.05
        radius = size * 0.22
        draw_mask.rounded_rectangle([margin, margin, size - margin, size - margin], radius=radius, fill=255)
        blue_rgb = (37, 99, 235)
        teal_rgb = (20, 184, 166)
        gradient = generate_gradient_image(size, size, blue_rgb, teal_rgb)
        img = Image.composite(gradient, img, mask)
        draw = ImageDraw.Draw(img)
        scale = size / 24.0
        draw_sparkle_polygon(draw, 0, 0, scale, (255, 255, 255, 255))
        return img

def generate_logo_navbar(dark_theme=False):
    # Height 48, Width 320
    img = Image.new("RGBA", (320, 48), (0, 0, 0, 0))
    
    # 1. Draw Icon at x=0, y=7 (size 34x34)
    icon = generate_logo_icon(size=34, white_theme=False)
    img.paste(icon, (0, 7), icon)
    
    # 2. Draw Text "Research Gap Finder AI"
    draw = ImageDraw.Draw(img)
    font_main = get_system_font(["Sora-Bold", "Sora", "Arial-Bold", "Helvetica-Bold"], 18)
    font_ai = get_system_font(["Sora-ExtraBold", "Sora-Bold", "Arial-Bold", "Helvetica-Bold"], 18)
    
    text_color = (255, 255, 255, 255) if dark_theme else (15, 23, 42, 255) # White vs #0F172A
    
    # Measure text manually to position gradient AI
    text_main = "Research Gap Finder "
    # textlength is supported in modern Pillow versions
    try:
        w_main = draw.textlength(text_main, font=font_main)
    except AttributeError:
        w_main = draw.textbbox((0, 0), text_main, font=font_main)[2]
        
    draw.text((46, 12), text_main, fill=text_color, font=font_main)
    
    # AI with gradient. We create a small text mask and composite
    ai_text = "AI"
    try:
        w_ai = draw.textlength(ai_text, font=font_ai)
    except AttributeError:
        w_ai = draw.textbbox((0, 0), ai_text, font=font_ai)[2]
        
    ai_mask = Image.new("L", (320, 48), 0)
    draw_ai_mask = ImageDraw.Draw(ai_mask)
    draw_ai_mask.text((46 + w_main, 12), ai_text, fill=255, font=font_ai)
    
    blue_rgb = (37, 99, 235)
    teal_rgb = (20, 184, 166)
    gradient = generate_gradient_image(320, 48, blue_rgb, teal_rgb)
    img = Image.composite(gradient, img, ai_mask)
    
    return img

def generate_logo_compact(dark_theme=False):
    # Height 48, Width 160
    img = Image.new("RGBA", (160, 48), (0, 0, 0, 0))
    
    icon = generate_logo_icon(size=34, white_theme=False)
    img.paste(icon, (0, 7), icon)
    
    draw = ImageDraw.Draw(img)
    font_main = get_system_font(["Sora-Bold", "Sora", "Arial-Bold", "Helvetica-Bold"], 18)
    font_ai = get_system_font(["Sora-ExtraBold", "Sora-Bold", "Arial-Bold", "Helvetica-Bold"], 18)
    
    text_color = (255, 255, 255, 255) if dark_theme else (15, 23, 42, 255)
    text_main = "RGF "
    
    try:
        w_main = draw.textlength(text_main, font=font_main)
    except AttributeError:
        w_main = draw.textbbox((0, 0), text_main, font=font_main)[2]
        
    draw.text((46, 12), text_main, fill=text_color, font=font_main)
    
    ai_text = "AI"
    ai_mask = Image.new("L", (160, 48), 0)
    draw_ai_mask = ImageDraw.Draw(ai_mask)
    draw_ai_mask.text((46 + w_main, 12), ai_text, fill=255, font=font_ai)
    
    blue_rgb = (37, 99, 235)
    teal_rgb = (20, 184, 166)
    gradient = generate_gradient_image(160, 48, blue_rgb, teal_rgb)
    img = Image.composite(gradient, img, ai_mask)
    
    return img

def generate_logo_full(dark_theme=False):
    # Height 100, Width 420
    img = Image.new("RGBA", (420, 100), (0, 0, 0, 0))
    
    # 1. Draw Icon (size 48x48) at x=10, y=16
    icon = generate_logo_icon(size=48, white_theme=False)
    img.paste(icon, (10, 16), icon)
    
    # 2. Draw Title "Research Gap Finder AI"
    draw = ImageDraw.Draw(img)
    font_title = get_system_font(["Sora-Bold", "Sora", "Arial-Bold", "Helvetica-Bold"], 22)
    font_ai = get_system_font(["Sora-ExtraBold", "Sora-Bold", "Arial-Bold", "Helvetica-Bold"], 22)
    
    text_color = (255, 255, 255, 255) if dark_theme else (15, 23, 42, 255)
    text_main = "Research Gap Finder "
    
    try:
        w_main = draw.textlength(text_main, font=font_title)
    except AttributeError:
        w_main = draw.textbbox((0, 0), text_main, font=font_title)[2]
        
    draw.text((74, 22), text_main, fill=text_color, font=font_title)
    
    ai_text = "AI"
    ai_mask = Image.new("L", (420, 100), 0)
    draw_ai_mask = ImageDraw.Draw(ai_mask)
    draw_ai_mask.text((74 + w_main, 22), ai_text, fill=255, font=font_ai)
    
    blue_rgb = (37, 99, 235)
    teal_rgb = (20, 184, 166)
    gradient = generate_gradient_image(420, 100, blue_rgb, teal_rgb)
    img = Image.composite(gradient, img, ai_mask)
    
    # 3. Draw Tagline "DISCOVER • ANALYZE • INNOVATE"
    font_tag = get_system_font(["Inter-Medium", "Inter", "Arial", "Helvetica"], 11)
    tag_color = (148, 163, 184, 255) if dark_theme else (100, 116, 139, 255) # #94A3B8 vs #64748B
    draw.text((74, 56), "DISCOVER • ANALYZE • INNOVATE", fill=tag_color, font=font_tag)
    
    return img

def main():
    logos_dir = os.path.dirname(os.path.abspath(__file__))
    print(f"Generating raster assets in: {logos_dir}")
    
    # 1. Logo icons
    print("Generating icons...")
    icon_light = generate_logo_icon(size=512, white_theme=False)
    icon_light.save(os.path.join(logos_dir, "logo-icon.png"), "PNG")
    
    icon_white = generate_logo_icon(size=512, white_theme=True)
    icon_white.save(os.path.join(logos_dir, "logo-icon-white.png"), "PNG")
    
    # 2. Navbar Logo (light / dark)
    print("Generating navbar logo...")
    navbar_logo = generate_logo_navbar(dark_theme=False)
    navbar_logo.save(os.path.join(logos_dir, "logo-navbar.png"), "PNG")
    
    # 3. Compact Logo
    print("Generating compact logo...")
    compact_logo = generate_logo_compact(dark_theme=False)
    compact_logo.save(os.path.join(logos_dir, "logo-compact-rgf.png"), "PNG")
    
    # 4. Full Logos
    print("Generating full logos...")
    full_light = generate_logo_full(dark_theme=False)
    full_light.save(os.path.join(logos_dir, "logo-full-light.png"), "PNG")
    
    full_dark = generate_logo_full(dark_theme=True)
    full_dark.save(os.path.join(logos_dir, "logo-full-dark.png"), "PNG")
    
    # 5. Favicons
    print("Generating favicons...")
    # Multi-resolution favicon.ico
    sizes = [16, 32, 48, 64]
    favicon_imgs = []
    for s in sizes:
        # Create standard icon image
        fav_img = generate_logo_icon(size=s, white_theme=False)
        fav_img.save(os.path.join(logos_dir, f"favicon-{s}.png"), "PNG")
        favicon_imgs.append(fav_img)
        
    # Save as .ico containing all resolutions
    favicon_imgs[0].save(
        os.path.join(logos_dir, "favicon.ico"),
        format="ICO",
        sizes=[(s, s) for s in sizes],
        append_images=favicon_imgs[1:]
    )
    
    # 6. PDFs
    print("Generating PDFs...")
    # Converting RGBA to RGB for PDF export (which doesn't support alpha channel transparency natively)
    full_light_rgb = Image.new("RGB", full_light.size, (255, 255, 255))
    full_light_rgb.paste(full_light, mask=full_light.split()[3])
    full_light_rgb.save(os.path.join(logos_dir, "logo-full-light.pdf"), "PDF")
    
    full_dark_rgb = Image.new("RGB", full_dark.size, (11, 15, 25)) # #0B0F19 background
    full_dark_rgb.paste(full_dark, mask=full_dark.split()[3])
    full_dark_rgb.save(os.path.join(logos_dir, "logo-full-dark.pdf"), "PDF")
    
    print("All branding assets generated successfully!")

if __name__ == "__main__":
    main()

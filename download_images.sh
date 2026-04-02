#!/bin/bash
DIR="assets/images"

# Logo
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop,q=95/dJo531vN51t06RgQ/untitled-design-stMl3P0JaoIYfERR.png" -o "$DIR/logo.png"

# Home carousel slides
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,fit=crop,q=95/dJo531vN51t06RgQ/2-1-OKE9OqtM1qverRcA.jpg" -o "$DIR/carousel-1.jpg"
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,fit=crop,q=95/dJo531vN51t06RgQ/blue-modern-pharmaceutical-industry-overview-presentation-JCIEs8ML2XGmnkOK.jpg" -o "$DIR/carousel-2.jpg"
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,fit=crop,q=95/dJo531vN51t06RgQ/1-1-GVYgn3QxlmqS4jf1.jpg" -o "$DIR/carousel-3.jpg"

# Home stats/metrics image
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,fit=crop,q=95/dJo531vN51t06RgQ/20260115_184646_0000-5J3SzTIy8XuJ5oSz.png" -o "$DIR/stats-image.png"

# Home service/capability image
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,fit=crop,q=95/dJo531vN51t06RgQ/chatgpt-image-mar-2-2026-08_59_14-pm-BjagYt18VcMp761z.png" -o "$DIR/service-capability.png"

# Manufacturing/facility image
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,fit=crop,q=95/dJo531vN51t06RgQ/1771445569712-1-1-whEpnhWoBP78V9Jq.png" -o "$DIR/manufacturing-facility.png"

# Laboratory image (used in multiple places)
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,fit=crop,q=95/dJo531vN51t06RgQ/laboratory-gc8a4d7095_1920-A85ean1N3vuOWnnd.jpg" -o "$DIR/laboratory.jpg"
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1440,fit=crop,q=95/dJo531vN51t06RgQ/laboratory-gbc0741254_1920-AE0PVZjzWzInZXDr.jpg" -o "$DIR/laboratory-2.jpg"

# Product images
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,fit=crop,q=95/dJo531vN51t06RgQ/20260216_180458---edited_20260217_200241_0000-nm2k4C38xONMfhX4.png" -o "$DIR/albumin-reagent.png"
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,fit=crop,q=95/dJo531vN51t06RgQ/amylase-kitn-AMkrEPBTwcBIA9yb.png" -o "$DIR/amylase-kit.png"
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,fit=crop,q=95/dJo531vN51t06RgQ/alk-p-oBc0GnHLWVRkX0ux.png" -o "$DIR/alk-phosphatase.png"
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,fit=crop,q=95/dJo531vN51t06RgQ/bilirubin-eRuRBlQf4DgMqWAo.png" -o "$DIR/bilirubin.png"

# Services page - category images
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=470,fit=crop/dJo531vN51t06RgQ/untitled-design-1-Y4LxM41ogcx7Qgg.jpg" -o "$DIR/biochem-reagents-category.jpg"
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=459,fit=crop/dJo531vN51t06RgQ/untitled-design-3-m6Lj3JMw4Rcz4kOD.png" -o "$DIR/hematology-reagents-category.png"
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=593,fit=crop/dJo531vN51t06RgQ/download-YNqPakvxp8spxGZ0.png" -o "$DIR/biochem-analyzer-category.png"
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=792,fit=crop/dJo531vN51t06RgQ/hematology-analyzer-2-vgjvljGTM197N5fG.png" -o "$DIR/hematology-analyzer.png"

# Services page - healthcare images
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=550,fit=crop/dJo531vN51t06RgQ/chemicals-g7a94df5c4_1920-A1aPyvnXj0uerOvk.png" -o "$DIR/chemicals.png"
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=550,fit=crop/dJo531vN51t06RgQ/photo-1532187643603-ba119ca4109e-Yan1WpvQg3uDlKp7.jpg" -o "$DIR/healthcare-professional.jpg"
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=550,fit=crop/dJo531vN51t06RgQ/photo-1669101283561-642d16d924ba-Yan1WpvR65sv7Ll8.jpg" -o "$DIR/modern-medical.jpg"

# Hematology reagents page images
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=750,fit=crop/dJo531vN51t06RgQ/untitled-design-5-Aq2qDaBWZZFzJnMB.png" -o "$DIR/hematology-reagents-hero.png"

# Rapid card image
curl -sL "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=768,fit=crop/dJo531vN51t06RgQ/pc94909186-99_specificity_infectious_disease_rapid_test_kits_hepatitis_b_hbsag_test_card-dWxB18BWP8t7V0zQ.webp" -o "$DIR/rapid-test-card.webp"

# Unsplash images for hematology reagents page
curl -sL "https://images.unsplash.com/photo-1532547616536-557a0d4d29ad?auto=format&fit=crop&w=768&q=80" -o "$DIR/residence-1.jpg"
curl -sL "https://images.unsplash.com/photo-1531591022136-eb8b0da1e6d0?auto=format&fit=crop&w=768&q=80" -o "$DIR/residence-2.jpg"
curl -sL "https://images.unsplash.com/photo-1483366774565-c783b9f70e2c?auto=format&fit=crop&w=768&q=80" -o "$DIR/residence-3.jpg"

# Testimonial avatars
curl -sL "https://images.unsplash.com/photo-1666887360364-4919ae373fcb?auto=format&fit=crop&w=48&h=48" -o "$DIR/avatar-ravi.jpg"
curl -sL "https://images.unsplash.com/photo-1631815589600-85ee48945ce1?auto=format&fit=crop&w=48&h=48" -o "$DIR/avatar-anita.jpg"

echo "Images downloaded!"

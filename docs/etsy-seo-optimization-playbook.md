# OchrePaper Etsy SEO Optimization Playbook

Tối ưu sâu dựa trên rubric **Etsy SEO (0–100)**:
- **Title:** `30%` (115–140 ký tự, đặt từ khóa chính ở đầu: `[Core Keyword] + [Attributes] + [Material/Style] + [Use Case]`)
- **Tags:** `25%` (đúng **13 tags**, mỗi tag **≤ 20 ký tự**, ưu tiên long-tail 2–3 từ + synonyms + room/occasion)
- **Description:** `20%` (160 ký tự đầu giàu từ khóa tự nhiên, nêu rõ tỷ lệ `2:3` US/UK/CA/AU & 300 DPI)
- **Attributes:** `15%` (đầy đủ `orientation`, `subject`, `room`, `primaryColor`, `secondaryColor`, `style`, `format`, `framingRatio`)
- **Images:** `10%` (10 slot ảnh mockup/texture/sizing chart/frame finish)

## Quy trình Audit tự động

```bash
npm run audit:etsy   # Chấm điểm content/etsy-listings.json, bắt lỗi < 90/100 hoặc tag > 20 ký tự
npm run media:cc0    # Xác thực sổ cái content/media-provenance.json (offline dry-run)
```

## Tận dụng nguồn tranh CC0 bảo tàng để tạo Edition mới (hợp pháp)

```bash
node scripts/fetch-cc0-artworks.mjs --query "botanical watercolor" --limit 5
```

1. Chọn tác phẩm **CC0 1.0 Public Domain** (AIC, The Met, Cleveland Museum of Art).
2. Cân chỉnh lại màu theo House Palette của OchrePaper (`#F5EFE6`, `#C68B3C`, `#A44A3F`, `#2C221E`), xuất đúng tỷ lệ **vertical `2:3` 300 DPI** (`8×12"` đến `24×36"` / `20×30` đến `60×90 cm`).
3. Ghi rõ provenance vào `content/media-provenance.json` trước khi đăng Etsy (digital) và Zazzle (physical archival framed).
4. Luôn gắn `rel="sponsored nofollow noopener"` + UTM attribution khi đặt CTA từ bài blog sang Etsy/Zazzle.

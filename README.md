# FAB GROUP Website + Admin

**Clean production package — new repository ready.**

## Setup

```bash
npm install
npm run dev
```

- Website: http://localhost:3000  
- Admin: http://localhost:3000/admin/login  
- Password: `fabadmin2027`

## Deploy (new GitHub repo)

```bash
git init
git add .
git commit -m "FAB GROUP production site"
git branch -M main
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main
```

Import the repo on Vercel → Deploy.

## Admin features

| Section | Syncs to website |
|--------|------------------|
| Settings (email, phone, WhatsApp, social) | Footer, Contact, social icons |
| Ventures | Home + venture pages |
| Insights | Insights page |
| Messages | From contact form |
| Media | Homepage gallery |

Social: enter handle or full URL for Facebook, Instagram, YouTube, X, TikTok, LinkedIn + WhatsApp number. Icons only show when a value is set; clicks open the correct profile/chat.

Data is stored in the browser (localStorage) for this demo. Same browser = full sync.

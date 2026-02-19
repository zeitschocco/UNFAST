# Unifast Blockchain Website

Modern, responsive website for Unifast Blockchain staking platform.

## 📁 Structure

```
website/
├── index.html          # Landing page
├── dashboard.html      # Staking dashboard
├── docs.html           # Documentation page
├── css/
│   ├── style.css       # Main styles
│   ├── dashboard.css   # Dashboard styles
│   └── docs.css        # Documentation styles
└── js/
    ├── web3.js         # Web3 integration
    ├── app.js          # Landing page scripts
    ├── dashboard.js    # Dashboard functionality
    └── docs.js         # Documentation scripts
```

## 🚀 Features

### Landing Page (index.html)
- Modern hero section with animations
- Features showcase
- Tokenomics display
- Interactive staking preview
- Responsive design
- Web3 wallet connection

### Dashboard (dashboard.html)
- Overview with statistics
- Stake/unstake interface
- Rewards claiming
- Transaction history
- Settings panel
- Real-time data updates
- Chart.js integration

### Documentation (docs.html)
- Sidebar navigation
- Code syntax highlighting
- Search functionality
- Copy code buttons
- Responsive layout

## 🛠️ Setup

### Option 1: Simple HTTP Server

```bash
# Using Python 3
cd website
python -m http.server 8080

# Using Node.js (http-server)
npx http-server -p 8080
```

Then open: http://localhost:8080

### Option 2: Live Server (VS Code)

1. Install "Live Server" extension
2. Right-click on `index.html`
3. Select "Open with Live Server"

### Option 3: Deploy to Production

#### Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

#### Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

#### GitHub Pages
1. Push to GitHub repository
2. Go to Settings → Pages
3. Select branch and folder (website/)
4. Your site will be available at `https://username.github.io/repo`

## 🔧 Configuration

### Update Contract Addresses

Edit `js/web3.js` and update the contract addresses:

```javascript
const CONTRACT_ADDRESSES = {
    mainnet: {
        token: "0x...", // Your deployed token address
        staking: "0x..." // Your deployed staking address
    },
    sepolia: {
        token: "0x...",
        staking: "0x..."
    }
};
```

### Customize Styling

Edit CSS variables in `css/style.css`:

```css
:root {
    --primary: #6366f1;      /* Main brand color */
    --secondary: #0ea5e9;    /* Secondary color */
    --accent: #10b981;       /* Success/accent color */
    /* ... */
}
```

## 📱 Responsive Breakpoints

- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px

## 🔗 Dependencies

### CDN Libraries
- **Font Awesome** - Icons
- **Google Fonts** - Inter, Fira Code
- **Chart.js** - Charts and graphs
- **Highlight.js** - Code syntax highlighting

### Local Dependencies
- **ethers.js** - Web3 interactions (included in web3.js)

## 🎨 Customization

### Change Brand Colors

1. Open `css/style.css`
2. Find `:root` section
3. Update color variables:

```css
:root {
    --primary: #YOUR_COLOR;
    --primary-dark: #YOUR_DARKER_COLOR;
    --gradient-primary: linear-gradient(135deg, #YOUR_COLOR1 0%, #YOUR_COLOR2 100%);
}
```

### Update Content

Edit HTML files directly:
- Change text content in sections
- Update links and navigation
- Modify feature cards
- Add/remove sections as needed

## 📊 Dashboard Features

### Statistics Cards
- Total Staked
- Pending Rewards
- Total Earned
- Current APY

### Staking Interface
- Amount input with MAX button
- Balance display
- Stake duration info
- Estimated rewards calculator

### Transaction History
- Filter by type (All, Stakes, Unstakes, Claims)
- Search by transaction hash
- Status indicators
- Etherscan links

## 🔐 Security Notes

1. **Never expose private keys** in client-side code
2. **Use environment variables** for sensitive data
3. **Enable HTTPS** in production
4. **Implement rate limiting** for API calls
5. **Add Content Security Policy** headers

## 🧪 Testing

### Manual Testing Checklist
- [ ] Wallet connection works
- [ ] Stake function works
- [ ] Unstake function works
- [ ] Claim rewards works
- [ ] Responsive on mobile
- [ ] All links work
- [ ] Charts display correctly

### Browser Testing
Test on:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📈 Performance Optimization

### Images
- Use WebP format
- Compress images
- Add lazy loading

### Scripts
- Minify JavaScript
- Defer non-critical scripts
- Use CDN for libraries

### CSS
- Minify CSS
- Remove unused styles
- Use CSS variables

## 🐛 Troubleshooting

### Wallet Not Connecting
- Check MetaMask is installed
- Ensure on correct network
- Check console for errors

### Contracts Not Working
- Verify contract addresses
- Check network matches
- Ensure contracts are verified

### Styles Not Loading
- Check file paths
- Clear browser cache
- Check CSS syntax

## 📝 License

MIT License - Same as main project

## 🤝 Contributing

1. Fork repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

## 📞 Support

- Documentation: See `docs.html`
- Issues: GitHub Issues
- Discord: [Link]
- Twitter: [@Unifast]

---

**Version:** 1.0.0  
**Last Updated:** February 19, 2026

# 🚀 🤖 AJ Sharing - Direct to Telegram Payment System

## ✨ What's New

Your payment system has been completely upgraded! Now when someone submits payment, it goes **directly to your Telegram** using the Telegram Bot API from the browser. **No more need to run `python app.py` or any server!**

## 🎯 Key Features

✅ **Direct to Telegram** - Payments go straight to your Telegram using Bot API  
✅ **Complete Payment Details** - You get all information in a formatted message  
✅ **Screenshot Support** - Payment proof images are sent automatically  
✅ **No Server Required** - Works completely in the browser  
✅ **Instant Notifications** - Get notified immediately when payments arrive  
✅ **Bilingual Support** - Full English and Myanmar language support  

## 🛠️ Setup Instructions

### 1. Update Your Telegram Bot Configuration

Edit `script.js` and update these values with your actual details:

```javascript
telegram: {
    bot: "https://t.me/YOUR_ACTUAL_BOT_USERNAME",
    channel: "https://t.me/YOUR_ACTUAL_CHANNEL",
    group: "https://t.me/YOUR_ACTUAL_GROUP",
    // These are the important ones for direct API access
    botToken: "YOUR_ACTUAL_BOT_TOKEN", // Get from @BotFather
    chatId: "YOUR_ACTUAL_CHAT_ID"     // Your personal chat ID
}
```

### 2. Get Your Bot Token

1. Message [@BotFather](https://t.me/BotFather) on Telegram
2. Create a new bot or use existing one
3. Get the bot token (looks like: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`)

### 3. Get Your Chat ID

1. Message your bot: `/start`
2. Visit: `https://api.telegram.org/botYOUR_BOT_TOKEN/getUpdates`
3. Look for `"chat":{"id":123456789}` - that's your chat ID

### 4. Test the System

1. Open `standalone-payment.html` in your browser
2. Fill out the payment form
3. Submit and check your Telegram for the notification

## 📱 How It Works

1. **Customer fills payment form** on your website
2. **Form data is processed** in their browser
3. **Direct API call** to Telegram Bot API
4. **You receive notification** with all payment details
5. **Screenshot is sent** as a separate message
6. **No server involved** - pure client-side solution

## 🌐 Language Support

Your payment system now supports **both English and Myanmar languages**:

- **Language Toggle** - Click the language button to switch between English and Myanmar
- **Complete Translation** - All form fields, labels, and placeholders are translated
- **Customer Choice** - Customers can choose their preferred language
- **Professional Appearance** - Maintains the same high-quality design in both languages

## 🔧 Files Modified

- `script.js` - Updated payment processing to use direct Telegram API
- `index.html` - Main website with integrated payment system

## 🌐 Usage Options

### Option 1: Use Existing Website
Your existing `index.html` now works with the new system. Just update the config and you're ready!

### Option 2: Use Main Website
Use `index.html` as your main website with integrated payment system. Perfect for:
- Complete business presentation
- Integrated user experience
- Professional appearance

## 📋 Payment Message Format

When someone submits payment, you'll receive this formatted message:

```
🔔 NEW PAYMENT SUBMISSION

📅 Date: [Current Date/Time]
💳 Plan: [Selected Plan Name]
💰 Price: $[Plan Price]
💳 Payment Method: [KBZ Pay/Wave Money/Bank Transfer]

👤 Customer Information:
• Name: [Customer Name]
• Phone: [Customer Phone]
• Email: [Customer Email]
• Location: [Customer Location]

📝 Additional Notes: [Additional Notes]

✅ Payment proof submitted successfully!
```

Plus the payment screenshot as a separate image message.

## 🚨 Troubleshooting

### Payment Not Received?
1. Check bot token is correct
2. Verify chat ID is correct
3. Make sure bot is started (`/start` command)
4. Check browser console for errors

### Screenshot Not Sending?
1. Image must be under 5MB
2. Supported formats: JPG, PNG, GIF
3. Check browser console for upload errors

### Bot Not Responding?
1. Verify bot is not blocked
2. Check bot permissions
3. Ensure bot token is valid

## 🔒 Security Notes

- Bot token is visible in client-side code (this is normal for Telegram bots)
- Only people with your bot token can send messages to your chat
- Consider using webhook mode for production use if needed

## 🎉 You're All Set!

Your payment system now works completely in the browser and sends all payments directly to your Telegram. No more server maintenance, no more `python app.py` commands - just pure, instant payment notifications!

## 📞 Support

If you need help:
1. Check the troubleshooting section above
2. Verify your bot configuration
3. Test with the standalone payment page first
4. Check browser console for error messages

---

**Happy collecting payments! 🎯💰**

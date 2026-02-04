# Master Test Credentials

## Master Phone Number for Testing

For easy testing and demonstration purposes, a master phone number has been added:

### Master Login Credentials
- **Phone Number:** `9999999988` or `+919999999988`
- **OTP:** `898989` (fixed, always works)

### How to Use

1. Go to the login page
2. Select "By phone" tab
3. Enter phone number: `9999999988`
4. Click "Send OTP"
5. Enter OTP: `898989`
6. Click "Verify & Login"

### Features
- ✅ Fixed OTP (no need to check backend console)
- ✅ Always available for testing
- ✅ Works with or without country code (+91)
- ✅ Creates account automatically on first login
- ✅ Starting balance: ₹1000

### Regular Users
All other phone numbers will receive a random 6-digit OTP that is printed in the backend console.

### Security Note
⚠️ **This is for development/testing only!** Remove or disable the master phone number in production.

---

## Other Test Accounts

### Email/Username Login
- **Username:** `testuser`
- **Password:** `password123`
- **Balance:** ₹1000

---

## Backend Console Messages

When using the master number, you'll see:
```
🔑 Master OTP for 9999999988: 898989
```

For regular numbers:
```
📱 OTP for +911234567890: 123456
```

---

**Updated:** 2026-02-03

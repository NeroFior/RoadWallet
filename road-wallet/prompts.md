## Firebase
I've built the front end for an app named "RoadWallet," which does the following:
  * Log travel expenses under categories
  * Add travelers to split costs and display each person's share
  * Show how much each traveler owes in real-time, as expenses are
added
  * List and delete expenses

Write the code to store and manage the app's traveler and expense data using Firebase's Realtime Database. Use my Firebase configuration and existing project code as a reference to get started:
  
```
```

Please include the entire JS code with detailed comments to help me understand it.

# Personal prompt to add expense paid by traveler
Currently the app only allows me to add expenses without specifying wwho paid for what. Can you add a functionality so that when I add an expense, I can select who paid for the expense, and then have the total owed by traveler update to reflect who owes what. For example, if one user pays for gas for 100$ and there are two travelers, then the traveler who paid for gas owes nothing, but the one who didn't pay for gas, owes 50$. Ensure it adjusts as expenses are added, per user. And ensure full totals of expenses remain displayed.

Let me know if these directions are unclear and ask follow-up question as needed before creating code.

Please include comments as usual to aid my learning.

### Prompt for mobile app
Please guide me through the necessary steps to make the Road Wallet app interface more mobile-friendly by allowing users to add it to their device's home screen for easy access. Be sure to include comments for my learning, and remind me of the steps required for the manifest, create a readme, steps to add to github and netlify.
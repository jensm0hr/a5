# A5
## Authors
Names: Jens Mohr

Emails: jensm@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?

    I used Ionic with Angular, capacitor preferences for storage, and TheCocktailDB's public API.

2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.

    Just use npm install, then ionic serve for the localhost.

3. How long, in hours, did it take you to complete this assignment?

    Probably around 12 hours on and off.

4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.

    I used claude.ai to help with understanding the way my frameworks handled things, and prompted things like how to best go about the typescript particularly. Majority of things were similar to the last project in terms of html and css styling. Also, since I found the database online, I of course used TheCocktailDB as a resource.

5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?

    None.

## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

9.5/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 1.5/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 2/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

    I used speakeasy theme with a dark wooden looking background and cream/brass colors. I also used limelight font for the title, headings, buttons, and stat numbers. I then added brass borders, rounded corners, and drop shadows. I thought this would go nicely with the bartender theme.

### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.

    The ingredient tiles are shared, each with a pressed state as well. The whole daily and endless pages share the game-board logic. Also, stat cards all share the same component.

9. pages.

    I have three pages including the Daily (one drink every day that is shared across users and persists when reloading), Streak & Scores (stats for the daily page), and Endless (a replayable game for practice, endless stats not saved like the daily). I thought these pages made the most sense for the scope of the game.

10. interactive feature(s).

    You can tap ingredients to add or remove them from your drink. Then, my favorite part is where you have to physically shake your glass to submit your guess by clicking and moving the glass with your mouse (hence the pun name "Shaken, Not Stirred"). There is also a three attempt limit with feedback given.

### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

    I used TheCocktailDB to fetch curated drink names, ingredients, and pictures/emojis. I parsed the lists from the search parameter and filtered out things like garnishes. The list of drink names is curated because there were some really obscure drink with too many ingredients. So, I gathered a small list of popular ones for the purpose of the assignment (expanding it would definitely be a next step), but everything else is live. I also used storage because the stats only mean something if the data persists. They are saved as json strings in capacitor preferences. Also, if it's important, the data is cached per session and the daily drink is seeded by date!

### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

    I realize a drag and shake gesture is hard for people with certain disabilities, so I also made it so the glass is a focusable button with an aria-label that you can tab to and enter to have the same submitting effect as shaking it. Same with the ingredient tiles as well and I demonstrate tabing through in the end of the demo video. I also made sure the text contrast is high so there should be no visibility issues.

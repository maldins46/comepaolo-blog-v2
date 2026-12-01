---
title: "Comepaolo Trainer: the engineering behind my fall workout plan"
date: 2026-11-29
excerpt: "Twelve weeks, three gym sessions and one run a week, a Claude skill acting as my coach, and a couple of tools I built on the side. This is how it went."
tags: [projects, gym, training, ai, claude]
image: /assets/article_images/2026-11-29-autumn-workout-plan/cover-image.jpg
---

Saturday, November 28th. A cold autumn morning in Milan.

For a few days a year, the trees here turn colours you don't get to see the rest of the time, and they frame the city's mix of buildings, from the Liberty-style palazzine to the glass towers, in a way that makes the whole place look alive. The sun is out, the air is cold and sharp, and the city is waking up. The weekend has finally arrived, with that usual feeling of freedom after a full week.

<figure>
  <img src="{{ site.baseurl }}/assets/article_images/2026-11-29-autumn-workout-plan/autumn.jpg" alt="The Naviglio Martesana in autumn">
  <figcaption>A small glimpse of the milanese fall. Shoot near Porta Nuova, November 2026.</figcaption>
</figure>

From my bedroom window I catch the only ray of sunshine before it disappears behind the buildings across the street. I'm happy, and not only because of the weather. This is not a weekend like the others. 

*Today I'm a high school senior about to sit his final exam, and this sunny morning is my notte prima degli esami.*

Let me explain guys, I haven't gone completely crazy.

Every weekend this autumn, I gave myself one goal to close the week: *bundle up and go for a run*. Keep going, don't stop, and run along the Naviglio Martesana. Do it every week, and possibly do it well. That day was the last one of a twelve-week plan, the final strength test after a season of contunuous improvement.

## How I used to do it

At the beginning of September I was back from three long, hot summer months: lots of sea, lots of good food, lots of great experiences. My body had paid for it. To be honest I wasn't in bad shape, just a little overweight. It happens to me every year, but this year, once I was back in my routine, I told myself: let's try doing something *structured* to get back in shape.

Structured was not exactly how I'd handled this in the past. In my first years in Milan I tried to stay fit mostly by running. Running is free, the gym is not. For a long time I ran pretty randomly. There were periods when I kept a steadier pace, usually because I had signed up for a 10k or a relay and needed at least a bit of preparation, but it was far from a real plan.

Last year I tried something more solid for the first time. I joined a gym, went twice a week with full-body routines suggested by the trainer, and added a weekend run whenever I could. It worked, to some degree: a bit of muscle and more energy day to day. I kept it up until June, and then I slowly lost the thread. I wasn't really paying attention to what I ate, I wasn't always consistent, and I wasn't seeing results. Mostly because I didn't have a plan. I was winging it.

## The plan

Fast forward to this September. For once, everything was in place to do better. **Work** was stable, with no crazy overtime or shifts, and **home and personal life** were stable too. I had no excuses basically to put my time in good use.

To start, I did what I suspect everyone who trains did recently to start anything: I asked an AI. Or rather, I iterated with one.

I opened Claude and started a conversation about a plan with two main goals: **lose around 5 kg**, **get better at running**, and possibly **gain some muscles**. I like signing up for the occasional race, and I've been doing it since well before it was cool. That said, I don't consider myself a real runner: I usually aim for 10k, also because a health issue keeps me away from competitive running, and sport in general.

I started with a prompt along these lines, just to show this wasn't pulled out of thin air:

```
You are an NSCA-certified strength coach with 15 years of experience in
training periodization. Use the principles of Bompa and Verkhoshansky to
build a personalised training mesocycle.

Goal: lose around 5 kgs, get better at running.
Available time: 12 weeks
Frequency: 4 days/week

Before you start, INTERVIEW ME about:
- Current level (strength tests: squat, bench, deadlift)
- Past injuries and limitations
- Available equipment
- Weak point to prioritise
- Experience with advanced techniques

```

From there I kept iterating with my friend Claude. Asking things, learning new things, doing some research outside the chat, and iterating again. After a few days at the end of August, I had something I was convinced by: **a twelve-week mesocycle** (6 September to 28 November), with three gym sessions a week (Monday, Wednesday, Friday) and a 10k run every Sunday, split into blocks:

<figure>
  <img src="{{ site.baseurl }}/assets/article_images/2026-11-29-autumn-workout-plan/plan.png" alt="Overview of the twelve-week plan and its blocks">
  <figcaption>The twelve weeks at a glance.</figcaption>
</figure>

Training doesn't happen in a vacuum, though. Alongside it I set up a nutrition plan: a balanced diet with calories kept under control wherever possible.

<figure>
  <img src="{{ site.baseurl }}/assets/article_images/2026-11-29-autumn-workout-plan/nutrition-plan.png" alt="Overview of the nutrition goals">
  <figcaption>The overall nutrition plan.</figcaption>
</figure>


## The tools: buy or build?

So I had a plan. What I was missing were the tools. A plan is nice, but turning a list of ingredients and gram weights into actual meals, or into a shopping list, is not trivial. Sure, I could ask Claude every time, but that's not the most efficient way to plan the groceries and fit everything into a normal week.

I went for a tour of the app store.

For **training**, I'd been using [Hevy](https://www.hevyapp.com/) for a while: it lets you build workout routines and track them for free, and it syncs with my smartwatch, so I can even train with just the watch and no phone. There's some manual setup at the start, but it's doable. Sold.

For **weight**, Hevy has its own tracking, but I found an app called [Libra](https://play.google.com/store/apps/details?id=net.cachapa.libra) with better charts, which also syncs with Google Health, and through that with Hevy. Done.

For **nutrition**, there were plenty of apps to track carbs and macros, build recipes and turn them into shopping lists. All very nice, except that every single one had a paywall, ads, or a freemium model that would sooner or later ask me for money.

Moral of the story, I've found few tools, but the "infrarstructure" to make them talk together, and to wire them up was still missing. Or better, even wiring up Hevy for example would have needed a lot of manual work.

And that's when I remembered I'm an engineer, and a geek before that. What if I built a couple of these tools myself? I had built the plan with Claude, so why not use it a bit more cleverly?

## Claude as a coach

Here's where the lightbulb went on. Claude already had all my conversations, and the threads I'd used to put together the training and nutrition plans. The idea was simple: **write a skill that turns Claude into my coach**.

Every Saturday, a scheduled routine runs the skill. It looks at the week's workouts and weight, writes a weekly report on what went well and what didn't, and adjusts training and nutrition for the following week.

Then I found the missing piece: Hevy has an API to read and edit workout routines, and on top of that, an **MCP server**. Bingo. That was exactly what I needed. I connected it, and suddenly the scheduled run wasn't just writing a report: it was updating my routines in Hevy directly. On Monday morning I'd open the app at the gym and find next week's weights already there.

<!-- TODO image (optional): simple diagram of the weekly loop: Hevy + scale + notes → coach skill → Hevy routines + email report -->
<figure>
  <img src="{{ site.baseurl }}/assets/article_images/2026-11-29-autumn-workout-plan/weekly-loop.png" alt="Diagram of the weekly coaching loop">
  <figcaption>The weekly loop: I train and log, the coach reads, decides, writes back and reports</figcaption>
</figure>

### How the coach thinks

An automation that writes to your training plan unattended can easily turn into a liability, so most of the skill is about keeping it honest rather than optimistic:

- **It reads before it decides.** The week's workouts from Hevy, the morning weigh-ins (only the morning ones: evening readings are 1–2 kg higher and just add noise), and any notes I left: comments on a Hevy session, or a reply to last week's report email ("slept badly all week", "work trip").
- **The 2x2 rule.** The load on an exercise goes up only when I beat the target by at least two reps on every set, for two sessions in a row. One good session is noise; two is a signal. Otherwise the load stays where it is, and the report says so plainly.
- **Guardrails.** Never more than +5 kg on an exercise in one week, never more than three raises per session. The deload and taper weeks can't be touched. If I miss two sessions, lose weight too fast, or mention *pain* (not soreness), it changes nothing and sends a report explaining why.
- **Write, then read back.** After updating the routines, it reads them back from Hevy, so the report describes what's actually in the app, not what it meant to write.
- **I stay in the loop.** Bigger changes, like swapping an exercise because the machine is always taken, are proposed in the report and only applied once I confirm. Context can make the coach more careful, never less: "I feel strong" doesn't unlock a bigger jump. As the skill itself puts it, *a coach that can be edited into anything is not one*.

Nutrition lives in a second skill, which knows my meal plan. The coach decides *whether* to adjust and by how much, based on the weight trend; the nutrition skill turns that into actual food. "Remove 150 kcal of carbs" is useless at dinner time. "Remove 40 g of rice at lunch" is not.

I was super curious to see it in action. The first week went by: I logged my workouts, tried to eat according to the plan, and on Saturday afternoon the first scheduled report landed in my inbox. So cool!

<!-- TODO image: screenshot of a weekly report email (blur anything personal) -->
<figure>
  <img src="{{ site.baseurl }}/assets/article_images/2026-11-29-autumn-workout-plan/report.png" alt="One of the weekly coach reports">
  <figcaption>One of the Saturday reports. Direct, no cheerleading</figcaption>
</figure>

## Sharpening the tools

As the weeks went on, I kept tuning the tools I was using. The Hevy + weekly report combo was working great, but nutrition was still a weak spot. Fitting the weekly groceries to the gram weights wasn't easy, and coming up with recipes meant improvising every time.

### Comepaolo Mealprep

So I built a small planner with Claude, and refined it over several weeks: [**Comepaolo Mealprep**](https://maldins46.github.io/comepaolo-mealprep/). It's free for anyone to use (though it's tuned mostly to my own plan, and the source is [on GitHub](https://github.com/maldins46/comepaolo-mealprep) if you want to adapt it).

You pick a few settings for the week, like the main protein and carb to batch-cook and freeze, and it generates a full week of breakfasts, lunches, snacks and dinners, balanced on calories and macros. From there you rework it like a kanban board: drag a meal onto another to swap them, open any meal to mix and match protein, carbs, veggies and cooking method, or pick a ready-made recipe. Lunches can be leftovers from the previous dinner, and free meals can go anywhere in the week. When you're done, you get the shopping list, grouped by supermarket section, with notes on what goes in the fridge and what goes in the freezer. You can even paste it straight into Google Keep.

It's a single HTML file, installable as a PWA, and everything stays in your browser.

<figure>
  <img src="{{ site.baseurl }}/assets/article_images/2026-11-29-autumn-workout-plan/mealprep-configurator.png" alt="The configurator in Comepaolo Mealprep">
  <figcaption>Configuration parameters in Comepaolo Mealprep</figcaption>
</figure>


<!-- TODO image: mealprep weekly board -->
<figure>
  <img src="{{ site.baseurl }}/assets/article_images/2026-11-29-autumn-workout-plan/mealprep-board.png" alt="The weekly board in Comepaolo Mealprep">
  <figcaption>The weekly board in Comepaolo Mealprep</figcaption>
</figure>

<!-- TODO image (optional): mealprep shopping list -->
<figure>
  <img src="{{ site.baseurl }}/assets/article_images/2026-11-29-autumn-workout-plan/mealprep-list.png" alt="The generated shopping list">
  <figcaption>And the shopping list it spits out</figcaption>
</figure>

Honestly, it was super useful. Especially in the first weeks, it taught me portions and gram weights, until I knew them well enough to do without the app. It also helped me discover combinations and recipes I didn't know, without getting lost in recipe websites, and while keeping the ingredients simple and healthy. By far the most useful tool I've ever built, and one I actually used every week.

### Comepaolo Trainer

The other tool is a dashboard: [**Comepaolo Trainer**](https://maldins46.github.io/comepaolo-trainer/#/). It's on a public URL, but password-protected, since it contains health data. The data is encrypted, and only gets decrypted in the browser once you type the passphrase. A GitHub Action pulls my workouts from Hevy and the coach's reports from Google Drive, and rebuilds it. The code is [on GitHub](https://github.com/maldins46/comepaolo-trainer).

I improved it bit by bit, based on what I wanted to see. It shows:

- **Where I am in the plan**: current week, its goal, and the weeks before and after.
- **Weight**: the trend against the plan's projection.
- **Lifts**: load progression on each exercise.
- **Running**: pace and distance of the Sunday runs.
- **Decisions**: every adjustment made along the way, like swapped exercises, held or raised loads, and changes due to things that happened during the week, each with its reason.

It also has a "time machine" that shows the dashboard exactly as it looked at the end of any week. Now that the cycle is over, it opens on the whole story: headline numbers, lift gains, the three blocks as chapters, and the coach's final report.

<!-- TODO image: trainer dashboard overview -->
<figure>
  <img src="{{ site.baseurl }}/assets/article_images/2026-11-29-autumn-workout-plan/comepaolo-trainer-dashboard.png" alt="The Comepaolo Trainer dashboard overview">
  <figcaption>Comepaolo Trainer, overview</figcaption>
</figure>

<!-- TODO image: trainer charts (weight vs projection, lift progression, running pace) -->
<figure>
  <img src="{{ site.baseurl }}/assets/article_images/2026-11-29-autumn-workout-plan/comepaolo-trainer-workouts.png" alt="Workout projection and effectie">
  <figcaption>Comepaolo Trainer, workout projection and effective.</figcaption>
</figure>

<!-- TODO image: trainer charts (weight vs projection, lift progression, running pace) -->
<figure>
  <img src="{{ site.baseurl }}/assets/article_images/2026-11-29-autumn-workout-plan/comepaolo-trainer-weight.png" alt="Weight projectrion and effective.">
  <figcaption>Comepaolo Trainer, Weight projection and effective.</figcaption>
</figure>
Nice to look at, first of all, and really useful to understand how the training was going.

## Living the plan

So I kept going, week after week. At the beginning it was hard, obviously.

I had to adapt my diet, and the way I cooked: where possible, I'd make my packed lunch from part of the previous night's dinner, to save time. I almost always went to the gym in the morning, to avoid the crowds and actually get the machines I needed. The side effect surprised me: **I had much more energy for the rest of the day**. And last but not least, the Sunday run. I never skipped it, even in terrible weather. When it was really impossible, I moved it to the treadmill.

<!-- TODO image (optional): a rainy run, a meal prep session, the gym at 7am... -->
<figure>
  <img src="{{ site.baseurl }}/assets/article_images/2026-11-29-autumn-workout-plan/me-training.jpg" alt="A moment from the twelve weeks">
  <figcaption>Me training. Let's wake up at 6 to go to the gym, what could go wrong</figcaption>
</figure>

## The final exam

Which brings us back to Saturday the 28th. The last day of the plan.

Week 12 was the taper: lighter loads and less volume, so I'd arrive fresh. The "final exam" was the usual 10k, but pushing harder than usual, trying to get the pace as low as I could.

I go out all bundled up and spend my hour running along the Martesana in the autumn cold. I push the pace as much as I can and accelerate wherever possible, up to my limit. As I always say, I'm not a runner, and there's a line I shouldn't cross.
<figure>
  <img src="{{ site.baseurl }}/assets/article_images/2026-11-29-autumn-workout-plan/strava1.png" alt="Strava summary of the final 10k">
  <figcaption>The final exam, as Strava saw it</figcaption>
</figure>

I cross my imaginary finish line after **56 minutes**, one of my best times ever. Strava says it's my second best, by a few seconds, but the app glitches every now and then, so in theory it could even be my best. Either way, I'll count it among my best: I felt the effort, and the rush of having actually done what I set out to do.

Plus a good amount of lean mass gained along the way.

## Takeaways

**What worked**

- **A real plan, with a feedback loop.** The difference from last year wasn't the exercises. It was having a plan that adapted every week to what I'd actually done, instead of what I hoped I'd do.
- **Tools I actually used.** No paywalls, no features I didn't need, built around how I live. When a tool is built for one person, it fits that person perfectly.
- **Rules over enthusiasm.** The 2x2 rule and the guardrails meant that most weeks, the coach told me to *hold*. Annoying at times, but it's probably why I got to week 12 without getting hurt.
- **Training in the morning.** Not something I'd planned, and maybe the biggest change to my daily life.

**What's missing**

It was a great journey, but also a bit of a leap in the dark. I chose to trust a machine instead of a professional. I was a bit skeptical, and it's definitely not right for everyone. The human side is the one thing missing here: someone who actually knows what they're doing, which I don't.

Still, I find the concept really interesting. I'd happily pay for a coach or nutritionist who used tools like these with their clients, to make the plan easier to follow day to day. I'm happy with the tooling I've built, and I'm not even a professional.

**What's next**

December is maintenance month. I've got two full-body routines ready, and I'll follow them whenever I can. I already know I won't be very consistent, with a few trips coming up, and that's fine: the goal is to hold on to what I've built, not to add to it.

After the holidays I'll start pushing again, but this time with a professional. The main reason is the health issue I mentioned earlier: twelve weeks of DIY went well, but the next step means pushing harder, and that's not a risk I want to take on my own.

The tools aren't going anywhere, though. I'll keep using them and refining them, this time based on the plan a professional gives me. Which is pretty much the setup I said I'd pay for: a human deciding the plan, and tools that make it easy to follow every day.

---

I held on, I made sacrifices, and I stuck to the plan I'd set myself. Twelve weeks later, here I am: five kilos lighter, faster on my 10k, and with more muscle than when I started.

I was happy in the autumn sun, and I knew it!

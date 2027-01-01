# Custom Suunto watch faces

Here you can find various watch faces that you can upload (using third-party tools) to your Suunto watch.

In each directory, the files that you can upload to your watch have the extension .wfa. Before the extension, there are three parts: the name of the face, the watch screen type, and the language of the watch face's name and description (this doesn't affect the faces themselves, which work well regardless of your watch interface language). Here are the screen types available:

* n (240x240 MIP screen): Suunto 9 Peak Pro
* o (280x280 MIP screen): Suunto Vertical 1
* q (466x466 AMOLED screen): Suunto Race 1, S, 2, 3S; Ocean; Nautic S; Vertical 2

All watch faces support the always-on display and accent color settings, and follow your time format setting (12-hour or 24-hour). They also show the status icon (charging, synchronizing, locked, do not disturb, storm alarm, etc.) without overlapping any other element.

The rest are the source files that go into the .wfa files. The entry point is main.js, which calls up the interfaces in the HTML files, and everything is described in manifest.json.

## An important note about watch faces with many complications

A bug in Suunto watch firmwares released as of 2026-12-07 makes watch faces with more than 5 complications not work correctly in the complication customizer: whenever you select the 6th complication with the crown or bottom button, the "Done" interface appears instead, then appears again if you try to dismiss the "Done" interface with the back action (bottom button or long-pressing the middle button).

You can work around this by swiping the "Done" interface downward twice or going up twice (top button or rotating the crown counter-clockwise), then tapping the complication instead.

# Data Circle

A watch face with 8 complications, all circles around the time, date and status icon. Any running stopwatch or countdown timer appears below the date.

This watch face is written to be efficient and only update the time once a minute, as well as each complication (including seconds, if you choose to use it) individually whenever its data changes.

![Data Circle watch face preview](/Data%20Circle/orig-pre-q.png)

# Data Lines

A watch face with 8 complications, of which 6 are lines of text and 2 are circles, in a crescent on the left, with the time, date and status icon in the middle. The battery meter is a circle in the lower-right area, and any running stopwatch or countdown timer goes into the upper-right area.

This watch face is written to be efficient and only update the time once a minute, as well as each complication (including seconds, if you choose to use it) individually whenever its data changes.

![Data Lines watch face preview](/Data%20Lines/orig-pre-q.png)

# THE RODRIGUEZ PROJECT BUG REPORTING
>BY ERIK RODRIGUEZ
>
 ## 🐧THE UI🐧
### [FIXED] [P3] [UI] #001 Blog Page Background not continuing after so many posts.        :checkered_flag:
**Cause:** Paint splashes are positioned using percentages of the page during page load.

**Fix:** Swapped to a repeating pattern that continues as the page grows. <br><br>

### [FIXED] [P1] [UI] #002 Journey Page Arrows are fucked.                                 :checkered_flag:
**Issue:** The SVG arrows break when on different sized page resolutions.

**Reason:** This currently isn't that big of an issue as the page isn't online yet.

**Fix:** Changed from static page arrows to dynamic ones. <br><br>

 ### [OPEN] [P4] [UI] #003 The Wonder Blog Return to Landing button is out of place.
 **Cause:** [TBD]

 **Fix:** [TBD] <br><br>
 
 ## 🌸THE CSS🌸
### [FIXED] [P4] [CSS] #001 Speech bubble tails did not match bubble colors.              :checkered_flag:
**Cause:** Tail background hardcoded to pink.

**Fix:** Changed tail background to inherit parent color. <br><br>

### [FIXED] [P2] [CSS] #002 Goals text barely visible.                                    :checkered_flag:
**Cause:** The text is barely visible due to the flexbox backgrounds and font-color.

**Fix:** We neon-signed some of the less readable portions. <br><br>

### [FIXED] [P4] [CSS] #003 Crab animation feels off.                                     :checkered_flag:
**Cause:** The animation for the crab doesn't seem animated enough.

**Fix:** We caused the crab to intermittently stop moving and wiggle around. <br><br>

 ## 🐛THE JAVASCRIPT🐛
 ### [FIXED] [P4] [JS] #001 Speech bubbles always appear on left side.                    :checkered_flag:
   **Cause:** Random position generated only once during page load.
   
   **Fix:** Moved random position generation into addBtn event. <br><br>

### [FIXED] [P2] [JS] #002 Delete/Edit blog has no security?                              :checkered_flag:
**Cause:** With no security, anyone can delete/edit blog posts. This was due to a lack of forethought since it wasn't online yet.

**Fix:** I added a simple password authentication, nothing too fancy, nothing to secure. Just to show it could be done. <br><br>

### [OPEN] [P2] [JS] #003 Project Search by not functioning at all.
**Cause:** [TBD]

**Fix:** [TBD] <br><br>

### [OPEN] [P2] [JS] #004 Create Project not functioning at all.
**Cause:** [TBD]

**Fix:** [TBD] <br><br>

 ## 📫THE STORAGE📫
 ### [FIXED] [P3] [STR] #001 Unorganized Github Repository                              :checkered_flag:
  **Cause:** Outdated version was messy since I was just throwing things in there as needed.

  **Fix:** I deleted all the outdated files, keeping only the index.html **AND** the README.md; then added the files of the current project.
  >Files were added on June 6th, 2026 at 1:55 PM EST. <br><br>

 ## ✈️THE NAVIGATION✈️
 ### [FIXED] [P1] [NAV] #001 Page not found.                                            :checkered_flag:
 **Cause:** We were using direct pathing, while the directory was that of my IU workstation rather than my home PC.

 **Fix:** We swapped to using relative pathing and that fixed our issues with pages not being found. <br><br>

 ### [FIXED] [P4] [NAV] #002 Journey Transitions work one way.                          :checkered_flag:
 **Issue:** Transitions work going through the (what I like to call the tree) directory to the branches, but do not work when going back to the root.

**Current Solution:** 
~~~
body {
    opacity: 1; 
    transition: opacity 0.5s ease;
}

body.fade-out {
    opacity: 0;
}
~~~
**AND**
getting the right amount of ". . /" + "transition.js"

 **Reason:** Currently working through it in my free time <br><br>

  ### [INVESTIGATING] [P4] [NAV] #002 About Me & Blog Transitions work one way.
  **Issue:** [TBD]

  **Fix:** [TBD] <br><br>
  
 ## ❤️THE CONTENT❤️
 ### [FIXED] [P3] [CON] #001 Images not found.                                        :checkered_flag:
 **Cause:** We were using direct pathing, while the directory was that of my IU workstation rather than my home PC. **PLUS** we had a folder within each page that held the photos used by that page.

 **Fix:** We managed to get relative pathing done for each pages images to a GENERALimage folder where I now store all the images used. <br><br>

 ### [FIXED] [P4] [CON] #002 Resume Updated.                                          :checkered_flag:
 **Cause:** Out of date Resume.

 **Fix:** Updated Resume to Semester of Fall 2026. <br><br>

  ### [IN PROGRESS] [P4] [CON] #003 Project thumbnails not loading via GitPages.
 **Cause:** The video files are too big, which doesn't make sense since they're only 25MB but I digress.

 **Fix:** [TBD] <br><br>
 ## THE PERFORMANCE

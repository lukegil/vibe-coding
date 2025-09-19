## Overview

This is a web app to be a companion to a workshop on vibe coding. The primary audience is people with little to no technical background. The goal is to get people comfortable prompting agents to write code; running that code; and then debugging. The underlying theme is using LLMs to cooperatively develop and express ideas. 

## Prerequisites

* Install VSCode  
* Pick an LLM of your choice (claude, gemini, chatgpt)

## What is Vibe Coding…?

When we write software, it’s the same as the old “make a peanut butter sandwich” task from elementary school. You need to be *super* specific – if there’s a stray colon or parentheses, the program breaks. BUT\! The languages we program in are already high-level abstractions. What we’re doing is just describing how things should work or look. The abstractions allow us to do this more easily, but with them we lose some control. Working with an llm allows you to program at a super high-level. You may have a bit less control, but can obviously do more  easily and with less stringent rules. 

## Projects

* Create a simple game  
  * Learn…  
    * Prompting for something to execute  
    * Adding code to a text editor  
    * Opening local html files in browser  
  * Task…  
    * Create a simple game from the past. This can be tetris, moonlander, breakout, whatever. The goal is to just ask the LLM to build it and then run it in your browser. If it generates an html file, download it and just double click the file in your Finder.   
    * Bonus: Ask the LLM to make a small change to the app.   
* Create a more complex world / game / app  
  * Learn…  
    * Complex prompting  
    * Debug / Development loop  
    * Run more complex programs  
  * Task…  
    * Create a more complicated game / world / app. This doesn’t need to be a really “rule heavy” game. It can just be moving around an environment with no real aim. The goal is to describe the look and feel of what you want. It can help to ask the llm to write a spec based on what you’re describing, or ask it to prompt you with clarifying questions.    
    *   
* Develop a piece of software to solve a concrete problem at work  
  * Learn… blah blah 

### Random Concepts

#### Mindset

Focus on making the idea in your head real. Don’t get bogged down with the details of how the code works. (You can\! And it’s neat\! But that’s sort of a different goal).

#### Languages

* HTML \- the bones of a web page  
* Javascript \- Animates a web page  
* CSS \- styles a web page  
* Python \- a programming language often used to build servers

#### It’s hard to break things

It’s rare for a developer to screw something up beyond repair. Even in cases where everything is broken on our computer, we just delete it and retrieve a fresh version from github. (Okay, this isn’t quite true… but I’m assuming most of you don’t have the permissions to break our database. But this certainly applies to whatever is on your computer)

This applies to you too\! There’s basically nothing you can do that can’t be undone, so don’t be precious\! Feel free to try things out: edit a file; run a script; open a random program\! The first important thing programmers learn is that computers are meant to be changed. 

#### Effective Prompting

It can often help to treat the LLM like a highly-skilled intern:

* They’re excited to help  
* They can do a lot of things  
* They have no context about your problem  
* They’re so eager to help, they may try to solve a totally different problem.

So, it can help to…

* Give it context \- This can be describing your company or your role; giving an example of what something is like (this should look like Instagram); or first producing a picture or screenshot of what you want it to be like.   
* Break requests into steps (problem decomposition) \- You wouldn’t ask the intern to solve everything at once. You’d ask them to do a part, or the simple thing, then add on to that.   
* Ask the LLM to reset – if you get stuck in a loop where it’s not being helpful, ask it to describe the problem you’re approaching. You can offer feedback on that, and then ask it to fix that underlying issue. 

#### Debug / Development Loop

The approach towards vibe coding is roughly trial and error-ing you’re way to working code. This isn’t *that* much different from certain approaches to writing software. “Test Driven Development” is a similar process used by developers: we write a test that fails, then update the code so that it passes. 

Program \-\> Run \-\> Update \-\> Run… 

Roughly, you’ll want to…

* Describe the way you want your software to work  
* Run it  
* Describe how you want it to be changed

Level 1: Use the LLM to program

* Describe that you want a game like Tetris  
* Download and open the HTML file  
* Oh no\! The background is black, and you want it to be white. Tell the LLM to update the background, re-download the file

Level 2: Debug with an LLM

* Describe that you want a game like Tetris  
* Download and open the HTML file…  
* Something goes wrong\!   
  * Gather information about what went wrong:  
    * What did you do to make it break  
    * Are there any errors showing on the screen  
    * Can you take a screenshot of the issue  
    * If you open the browser “developer tools”, do you see any red text in the console?  
  * Collate this information and ask the LLM to solve the issue. 

Level 3: Complex software with an LLM

* Describe that you want a game like Candy Crush. Create an in-depth description of the game  
* Ask the LLM to review your description, ask clarifying questions, and then produce a larger software spec.   
* Pass the software spec to a coding agent like Cursor, Claude Code, or Codex, and ask it to implement. 


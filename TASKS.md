## Overview 

This is a client-side web app that should be able to run on Github Pages. It is a companion to a workshop on Vibe Coding. The idea is students complete projects and learn new skills along the way. It should be…

* Friendly: Don’t use technical jargon, don’t use harsh graphics  
* Interactive: Where possible, ideas should be illustrated or have corresponding interactions

## User Interface

The app only needs to run well on medium to large screens. The overall architecture is a series of pages. Each page has a “next” and “previous” button at the bottom. Project pages have two panes. The left pane has new concepts and ideas. The right pane has the current project description. 

### Look and Feel

It should be fun and beachy. The primary source material should be:

![][image1]

## Programming Approach

You should use clearly documented functions with extensive docstrings defining arguments and return values. You should keep an ongoing [SPEC.md](http://SPEC.md) that outlines the end-user functionality. You should keep an “[ARCHITECTURE.md](http://ARCHITECTURE.md)” that describes how the app is built, important functions, etc. 

## Task 1: Basic Structure

I’d like you to create a very basic app structure. It should have…

* 4 pages  
  * A welcome page that says “Welcome”  
  * An intro page that has a hero-sized lorem ipsum   
  * Two project pages

You should be able to click between them. 

## Task 2: Style Updates. 
I'd like you to update the look and feel of the app. It should match what's found in STYLE_GUIDE.md. That is based on design_inpo.png. It should:
* Use the same color scheme
* have a similar "comic" feel
* Incorporate the two characters seen in the image.

## Task 3: Project pages. 

Let's update the structure of the project pages. The key idea is to have the Task in the right pane. There should be two panes on the left side. The top pane include "Key Ideas". The bottom left pane includes small widgets with text. When clicked, they launch a modal with text inside. 

They should float over the background.

You do not need to fill in the actual content now. The goal is to get the structure down.

## Task 4: Introduction Page Text Updates

Make the following changes to the content. 

### Introduction page
Text should say:
```
When we write software, it’s the same as the old “make a peanut butter sandwich” task from elementary school. You need to be *super* specific – if there’s a stray colon or parentheses, the program breaks. BUT\! The languages we program in are already high-level abstractions. What we’re doing is just describing how things should work or look. The abstractions allow us to do this more easily, but with them we lose some control. Working with an LLM allows you to program at a super high-level. You may have a bit less control, but can obviously do more easily and with less stringent rules. 

Enough talking, let's build!
```

Below in a separate textbox it should say:
```
Mindset:
Focus on making the idea in your head real. Don’t get bogged down with the details of how the code works. (You can\! And it’s neat\! But that’s sort of a different goal).
```


## Task 5: Project Page 1

I'd like to update the content on the first Project Page. 

### Right Pane
Title: Create and Build a Simple Game

Content:
```
Goal: Create a simple game from the past. 

It can be tetris, moonlander, breakout... whatever! The key is to get comfortable asking an LLM to output code and then running it.
```

### Key Ideas
1. Prompt an LLM to output code.
2. Add that code to a text editor.
3. Run that code

### Widgets

#### Widget 1: Languages You'll Encounter

Modal section 1:
* HTML \- the bones of a web page  
HTML creates the basic structure of web pages. It defines where text and images go, that there's a navigation bar above the content, etc

* CSS \- styles a web page  
CSS adds flesh to the bones. It adds colors, changes the shapes and sizes, and can even do simple animations. Without CSS, the web would all look like old-school wikis or Drudge Report.

* Javascript \- Animates a web page  
This body's gotta move! Complex web interactions (like this window opening!) are defined in javascript. It can _also_ be used as a "backend" language. 

* Python \- a programming language often used to build servers
Adding memory to the body... Okay, the metaphor fell apart. Sometimes your app will be complex enough you need a database and a server. Other times you may be building something that just processes data and there's no UI. In these cases, often the LLM will write in Python.

#### Widget 2: It’s hard to break things

Modal Content:
```
It’s rare for a developer to screw something up beyond repair. Even in cases where everything is broken on our computer, we just delete it and retrieve a fresh version from github. (Okay, this isn’t quite true… but I’m assuming most of you don’t have the permissions to break our database. But this certainly applies to whatever is on your computer)

This applies to you too\! There’s basically nothing you can do that can’t be undone, so don’t be precious\! Feel free to try things out: edit a file; run a script; open a random program\! The first important thing programmers learn is that computers are meant to be changed. 
```

## Task 6: Project Page 2

### Right Pane
Title: Create and Build a Custom Game or Simple App

Content:
```
Goal: Create a custom game or app you come up with

Create a more complicated game / world / app. This doesn’t need to be a really “rule heavy” game. It can just be moving around an environment with no real aim. The goal is to describe the look and feel of what you want. It can help to ask the llm to write a spec based on what you’re describing, or ask it to prompt you with clarifying questions.  
```
### Top Left Pane
Title: Key Tasks

Items:
```
Build more complex prompts
Use the Debug / Development loop  
Run more complex programs
```

### Widgets

#### Widget 1: Effective Prompting

It can often help to treat the LLM like a highly-skilled intern:

* They’re excited to help  
* They can do a lot of things  
* They have no context about your problem  
* They’re so eager to help, they may try to solve a totally different problem.

So, it can help to…

* Give it context \- This can be describing your company or your role; giving an example of what something is like (this should look like Instagram); or first producing a picture or screenshot of what you want it to be like.   
* Break requests into steps (problem decomposition) \- You wouldn’t ask the intern to solve everything at once. You’d ask them to do a part, or the simple thing, then add on to that.   
* Ask the LLM to reset – if you get stuck in a loop where it’s not being helpful, ask it to describe the problem you’re approaching. You can offer feedback on that, and then ask it to fix that underlying issue. 


#### Widget 2: Debug / Development Loop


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

## Task 7: LLM Widget

I'd like to create a reusable widget. It is used to help students dive deeper into a topic. It should allow a user to click it, have text copied to their clipboard, and then display a few llm provider links. They can click on those and be brought to that llm's website


* Have a button that illustrates "diving deeper"
* On click, the state of the button changes to say: "Prompt Copied"
* Next to this text there are three links to gemini.google.com, chatgpt.com, and claude.ai
* When clicked, they open a new tab 
* After 3 seconds, the button should reset

This will be a key learning component so is important to get right. I'd like you to...
* Update the STYLE_GUIDE.md with a description of this component, ask me for review
* Outline a plan to ensure the creation of a reusable, robust component. Ask me for review.
* Finally implement. The first instance should exist on project page 1 > Languages you'll encounter widget. For now just set the prompt as "test prompt"


## Task 8: Dive Deeper Items

I'd like you to add several versions of "Diver Deeper" feature. 

### Languages you'll encounter
This is the existing widget. The prompt should be:
```
I want to learn how to evaluate and use code generated by LLMs for web development.

Context: I'm a beginner programmer using AI tools to help me code. I need to understand the web development code that LLMs generate so I can verify it's correct and modify it for my needs.

Specific learning goals:
1. Understand the three core web languages: HTML, CSS, and JavaScript, along with Python.
2. Learn how these languages work together in a web page
3. Know how to test and run code snippets locally
4. Recognize common patterns and potential issues in AI-generated web code

I learn best with:
* A simple, concrete example (like building a basic interactive button)
* Visual aides, diagrams, and interactive examples
* Interesting historical anecdotes to keep me engaged

Background: I have basic computer skills but no formal programming education.
```

### Effective Prompting
The Effective Prompting widget should use the following prompt:

```
I want to learn how to effectively prompt LLMs to help me create web apps. Using the following prompt as an example, I'd like you to teach me how to approach prompting; how I should structure them; how to provide the right context; and finally how to use LLMs to craft a prompt: Can you create a tetris game website?

For context, I'm a non-programmer learning how to vibe code. 
```

#### Build more complex prompts
This is under Key Tasks on Project Page 2. Add a "Dive Deeper" button there. It should have the following prompt:

```
I'm learning to vibe code and I'm trying to prompt an LLM to produce code for a web app. First, ask me clarifying questions. Once I answer those, I'd like you to produce a version of the prompt, that I'll update:

[YOUR PROMPT HERE!]
```
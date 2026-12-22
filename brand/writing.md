# Writing

The words on a page are part of the drawing. They should be as exact as the
linework and as plain as the type: someone reading them for the first time
should know what each thing is, what it's for, and what will happen if they
choose it, without having to guess.

This file has the rules for every page, the habits to avoid, and then what
changes for each kind of page: an application, a product page and a personal
site.

## Every page

- **Describe what a thing is.** Lead with what it is or what it's used for
  ("A private channel for your staff", "Used for announcements"), not a clipped
  summary of what it does.
- **Write whole sentences.** A hint, an intro or a description is a sentence
  with a subject and a verb. Labels, buttons and headings can be short, but
  they still name something specific.
- **Give the reader the context before the choice.** Everything someone needs
  in order to decide goes on the visible line, before they tick, press or pick.
  Don't hide it in a detail that only appears afterwards.
- **Say what will happen.** When an action changes something outside the page
  (a Discord server, a file, someone else's inbox), say what it changes, in
  those terms: "teamroom creates a new category called Staff".
- **Use only words the reader has been given.** Explain a term the first time
  it appears, or use a plainer one. Don't make up names for things ("recipe",
  "the board") unless the page has said what they mean.
- **Use other products' own names for their things,** so people can find them
  there: Discord's "Priority Speaker", not "talks over others".
- **Be clear and complete, not long.** Say it once, in the fewest plain words
  that leave nothing out. A reading grade of 8 or below.
- **Sentence case** for headings, buttons, labels and menu items. The mono
  label type is uppercase by style, never typed in capitals.
- **Canadian spelling** (colour, centre, cancelled), and digits for numbers
  ("3 teams").
- **Humour is wry, never cute,** and only where nothing is being decided: an
  empty state, a margin note, a footer. Never in an error or a confirmation.

## Habits to avoid

These are the ways writing (Claude's especially) goes wrong while looking
tidy. They squeeze out the context the reader needs, or make them work out
what a line means. Check every page for them.

| Habit                                    | Looks like                                                      | Write instead                                                                                     |
| ---------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **Fragment pairs**                       | "News. Other servers can follow it."                            | "An announcement channel. Other servers can follow it to get its posts."                          |
| **Semicolon pairs**                      | "Anyone asks; staff answer."                                    | "A channel where anyone can ask a question and your staff answer it."                             |
| **Slogan intros**                        | "An event is a lobby and its teams, run together on the board." | Say what the page is for and what someone does on it, in a sentence or two.                       |
| **Hints that say what it will do**       | "Moves everyone back when the round ends."                      | Say what it is first: "Where people go when a round ends. teamroom moves them there."             |
| **Squeezing a hint onto one line**       | A hint cut down until the context is gone                       | Take the second line. A complete hint is better than a short one.                                 |
| **Context behind the choice**            | Permissions shown only after a box is ticked                    | Put what decides the choice on the line beside the box, before it's ticked.                       |
| **Naming the setting, not the choice**   | A checkbox labelled "Default notifications"                     | "Notify new members only about @mentions", with Discord's name for the setting on the line under. |
| **Vague labels**                         | "Name", "Role", "Channel"                                       | "Role name", "Role for your staff", "Channel for check-in".                                       |
| **Words the reader hasn't been given**   | "Shown on the board", "is here"                                 | Name the thing, or say what it is the first time.                                                 |
| **Naming a place instead of the change** | "In a new Staff category"                                       | "teamroom creates a new category called Staff."                                                   |

To check a line, read it as someone who has never used the product and has
only this page in front of them. If they would have to ask "what's that?" or
"what happens if I do?", the line isn't finished.

## Applications

The Quiet and App levels: dense tools, forms, setup flows, settings and
admin. People use them to change something they care about, such as their
server or their event, so the words are there to help them decide and act.

- **Field labels name exactly what goes in the field:** "Role name", "Start
  time", "Channel for check-in".
- **A checkbox or choice tile says what choosing it does,** not the name of
  what it changes. If the setting has a name elsewhere (in Discord, in the
  browser), put that name on the line under it.
- **Hints describe.** A hint under a field or choice says what the thing is or
  is for, and anything someone needs to decide. It doesn't repeat the label.
- **Buttons are a verb and its object:** "Create event", "Move team", "Save
  changes". The button that finishes a dialog says what it does, not "OK" or
  "Submit".
- **Let the controls show their state.** A tile or button doesn't carry
  words like "Added" or "Selected": its look and what appears on screen show
  that.
- **Confirmations say what will happen and whether it can be undone:** "Delete
  the event Spring Cup? Its teams and notes are deleted too. This can't be
  undone." The button repeats the action ("Delete event").
- **Errors say what went wrong and what to do next,** in the reader's terms,
  not the code's: "Discord didn't let teamroom move Ana. teamroom needs the
  Move Members permission in that channel." Don't blame the reader.
- **Empty states say what goes here and how to add the first one,** in one
  plain sentence: "No notes yet. Point at something to leave one." This is
  also the one place a Quiet screen's words can be wry.
- **Summaries and plans group by kind** (Roles, Channels, Messages), with each
  item said in full, not one mixed list.
- **Where something is already there, say so plainly:** "Your server already
  has a #rules channel. You can use it or create a new one."
- **Say what's private:** "A private channel that only Staff can see."
- **Report outcomes honestly.** If some of an action was skipped, say which and
  why ("2 people weren't moved because they aren't in voice"), and don't call
  a skip an error.

## Product pages

The Product level: a landing page that explains a product and asks someone to
try it. See [product.md](product.md) for the page itself. The reader is
deciding whether the product is for them, so the words describe it concretely.

- **The headline says what the product is or does, for whom:** "Run your
  tournament's Discord voice from one page". Words set in the accent are the
  ones that matter most, never a pun.
- **The lede says it again in more detail,** in one or two sentences: who it's
  for, what they do with it, and what it saves them.
- **One idea per section,** and its title says the idea. A feature is a short
  heading and one plain sentence about what it lets someone do.
- **Name real things.** Show what the product does with specifics (the Discord
  channels it makes, the steps it takes) rather than adjectives.
- **No hype words:** "seamless", "effortless", "powerful", "revolutionary",
  "supercharge", "unlock". If something is fast or easy, show it.
- **Say what the demo shows in the copy beside it** ("The bot calls out every
  catch"), not in notes pointing at it.
- **The closing call is a question the reader can say yes to** ("Ready to stock
  your pond?"), followed by the same two buttons as the hero.
- **Buttons say what happens:** "Add to Discord", "Sign in with Discord", "See
  how it works". Not "Learn more".

## A personal site

The Site level: modfox.ca and pages like it. This is modfox speaking, about
what they do, what they're curious about and who they support, so it's
written in the first person and sounds like a person.

- **First person, plainly:** "Hey! I'm modfox. I'm a software developer by
  trade." Then what they do and care about, in their own words.
- **Each section says what's in it** in a sentence, the same on the home page
  and as the section's own intro: "Where I follow a question as far as it
  goes." "Some of what I've built and put out into the world." Not a tagline.
- **A section's ask comes after what it holds,** in one plain line: "Have an
  idea you'd like to build together? If it clicks, I'm in. Find me on
  Twitter."
- **Warm and wry, never cute or salesy.** The humour lives in the asides, not
  in the facts.
- **No drafting words as decoration:** no "Sheet 2 of 3" or made-up
  measurements. "In progress" on a placeholder is fine: it's true.
- **Say what links are and where they go,** in the sentence they belong to:
  "See everything I've commissioned on VGen", not "Here" or "Check it out".
- **Speak about other people accurately and kindly.** Use their own names and
  pronouns as they give them, and link to them.

## Before you finish

- [ ] Every hint, intro and description is a whole sentence that says what something is
- [ ] Everything needed to decide is visible before the choice
- [ ] Anything that changes something outside the page says what it changes
- [ ] No fragment pairs, semicolon pairs, slogan intros or made-up names
- [ ] Labels and buttons are specific; checkboxes say what choosing them does
- [ ] Errors and confirmations say what happened or will happen, and what to do
- [ ] Read as a first-time visitor: nothing left to guess

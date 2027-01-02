/* =============================================================================
   Tom Houck EP — project data
   -----------------------------------------------------------------------------
   Edit THIS file to update lyrics, demo links, checkmarks, players, and
   session details. You do not need to change app.js or index.html for
   ordinary production updates.

   Lyrics:
     Set song.lyrics to plain text (line breaks are kept). Leave it as ""
     and the card will show a short placeholder until lyrics are added.

   Notes:
     song.tomNotes  — Tom’s production notes. A single string, or an array of
                      strings (the first item is the original general note;
                      later items show as bullets under the same heading).
                      Leave "" / [] or omit to hide the Tom’s notes block.
     song.robNotes  — Rob’s notes as an array of bullet strings. Leave [] or
                      omit to hide the Rob’s notes block. The Notes section
                      is omitted entirely when both are empty.

   Playlist:
     The playlist near the top lists every song whose latestMix.file is an
     arrangement version ("arr" followed by a number, such as arr2 or arr3),
     in EP song order. New arrangement latestMix uploads appear there
     automatically. Other latestMix files (such as the duet demo)
     stay on their song card only.

     For a final track, put it in latestMix with final: true. It is labeled
     "Final Pre-Production Demo". A song with cut: true is left out of the playlist.

     A/B/C versions: to add a Version B to a song, add this next to its
     latestMix (url and file from the NEW DEMOS folder link, dl=1):
       versionB: { url: "https://www.dropbox.com/scl/fo/...", file: "Song verB.mp3" }
     A Version C goes in a matching versionC: { url, file, note } entry.
     Further alternates can go in altVersions: [{ ver: "D", url, file, note }].
     That song's current track is then labeled "Version A" in the playlist,
     its alternate versions are listed right after it, and all of them appear in the song
     card's Demos list. Songs without alternates keep their plain title.

   Playlist notes:
     Optional per-track note shown in the playlist player under the
     "Track X of Y" line. Add note: "..." inside latestMix (the current /
     Version A track), inside versionB / versionC, or in an altVersions
     entry. Leave it
     out or "" to show the placeholder dash.

   Demo links:
     song.demos.latestUrl  — audio file for the on-card player (mp3, wav, etc.)
     song.demos.versions   — download / link list. If "url" is set, the label
                             becomes a link; otherwise "note" is shown as text.

   Checkmarks:
     List completed stage ids in song.done, for example:
       done: ["suno", "arrange", "click"]
     Stage ids:
       Pre-production: deposit, suno, arrange, click, orch, charts, finalBounce
       Production:     drums, drumEdits, bass, acoustic, rhythm, gtrEdits,
                       keys, fiddle, fiddleEdits, eg2, leadVox, leadEdits,
                       bgVox, bgEdits, deliver
       Post:           mix, atmos, master
     Only stages that apply to that song are shown. A stage applies when
     the matching flag is present (see song.flags), or when the stage has
     no flag (it applies to every song).

   Players:
     Put the player’s name on the matching flag, or true if the part is
     needed but no name is assigned yet (shown as TBA for EG2).
     Flag keys: drums, bass, acoustic, rhythm, gtrEdits, keys, orch,
     fiddle, eg2, leadVox, bgVox.
   ============================================================================= */

window.TOM_HOUCK_EP = {

  /* Banner across the very top of the dashboard (after login).
     Set to "" to hide it. */
  banner: "Pre-production is in progress.",

  /* Dashboard "Updates" list (newest first). Each entry: date + text.
     Leave the array empty ([]) to hide the section. */
  updates: [
    {
      date: "Jan 2, 2027",
      text: "James O'Neal's $200 for background vocals on My God is Bigger is now on the budget (Jan 14 at Stormy Cooper). New totals: $3,500 paid, $18,210 still due, $21,710 total."
    },
    {
      date: "Jan 2, 2027",
      text: "Simone Gundy is confirmed: $400 for co-lead vocal on Always Always Beautiful and $200 for background vocals on My God is Bigger ($600 total). Simone and James track these on Thu, Jan 14 at Stormy Cooper Media during James’s 10 AM–2 PM session; Tanner Bishop follows 2–6 PM. Mon, Jan 11 is a proposed half day at Stormy Cooper, pending confirmation, for Tanner to track the lead on My God is Bigger plus one more track."
    },
    {
      date: "Dec 31, 2026",
      text: "Vocals are confirmed for Thu, Jan 14 at Stormy Cooper Media, 10 AM–6 PM: James O’Neal 10 AM–2 PM and Tanner Bishop 2–6 PM. If Simone isn’t available that day, James tracks his other two songs. Tanner’s proposed Jan 5–12 vocal window is removed. Jan 11 is a proposed half day at Stormy Cooper for Tanner, to be confirmed only if Simone comes in on the 14th and My God is Bigger leads still need doing; otherwise, Tanner’s second session will be in February alongside James’s. James’s second session is in February, date TBD. Simone’s quote is still pending."
    },
    {
      date: "Dec 31, 2026",
      text: "James O’Neal’s earliest availability is Jan 14: one vocal session that day at Stormy Cooper, second session in February (date TBD)."
    },
    {
      date: "Dec 31, 2026",
      text: "Quote in: James O’Neal — $200 for background vocals on My God is Bigger (awaiting Tom’s approval)."
    },
    {
      date: "Dec 31, 2026",
      text: "The Dark Horse: the guitar solo is now a keys solo (Rob), so the electric guitar solo ($100) is removed. No background vocals on My Southern Star."
    },
    {
      date: "Dec 31, 2026",
      text: "Final bounces are complete for all 7 pre-production demos."
    },
    {
      date: "Dec 31, 2026",
      text: "Deposit received for Always Always Beautiful. Click/guides sent to Darius and Stormy Cooper ahead of the Jan 4 drum session (10 AM–6 PM). Quotes requested from James & Simone; Zoom calls with Dave and Nick coming in the next week. Pace: drums, remote guitars, orchestration and some vocals in the first half of January; remote keys and revisions in the second half; Hendyamps piano/lead guitar and remaining vocals in the first half of February; final edits and mixing in Nashville in the second half."
    },
    {
      date: "Dec 31, 2026",
      text: "Click and guide tracks are complete for all 7 songs."
    },
    {
      date: "Dec 29, 2026",
      text: "",
      items: [
        "Always Always Beautiful final pre-production demo posted: extended outro, with an a cappella ending.",
        "The Dark Horse final pre-production demo posted: run-up also on the last-chorus transition into the epic ending.",
        "Tom signed off on The Dark Horse and Always Always Beautiful — song selection complete."
      ]
    },
    {
      date: "Dec 28, 2026 (evening)",
      text: "Tom’s notes on the arrangements.",
      items: [
        "I Wonder What You’re Thinking cut.",
        "All other songs confirmed in.",
        "The Dark Horse: alternate demos posted, all with the extra bar at the end of Chorus 1; Tom to pick one.",
        "My God is Bigger: keep the arr3 direction, especially the gospel choir; mix in the guitars as discussed.",
        "My Southern Star: using the demo with the missing C-chord bar added; probably retard only at the final G chord.",
        "Say Hello to Jesus: chorus demo with choke; keep the emphasis on “Savior”; discuss first-verse and chorus drumming with Darius.",
        "Always Always Beautiful: keep the length; make the ending cleaner.",
        "Always Always Beautiful alternate demo posted: shorter ending, a cappella on the last word."
      ]
    },
    {
      date: "Dec 28, 2026",
      text: "Songs with alternate arrangements are now posted. Awaiting Tom's further notes on My God is Bigger and I Wonder What You're Thinking, and his notes on these additional versions."
    },
    {
      date: "Dec 28, 2026",
      text: "I Wonder What You’re Thinking arrangement is done, its arr3 pre-pro mix is up in New Demos, and it has been added to the playlist."
    },
    {
      date: "Dec 27, 2026",
      text: "Theme to an Imaginary Love Story arrangement is done, its pre-pro mix is up, and it has been added to the playlist. My God is Bigger has been updated to its arr3 pre-pro mix."
    },
    {
      date: "Dec 15, 2026",
      text: "New song added, Always Always Beautiful, with a duet demo. New pre-pro mix of Say Hello to Jesus is up. Dark Horse arrangement is done and its pre-pro mix is up. New arr2 playlist at the top of the page. My Southern Star arrangement is done, its pre-pro mix is up, and it has been added to the arr2 playlist. Always Always Beautiful arrangement is done, its arr2 pre-pro mix is up, and it has been added to the arr2 playlist."
    },
    {
      date: "Dec 14, 2026",
      text: "New pre-pro mix of A Taste of Forever is up."
    },
    {
      date: "Dec 9, 2026",
      text: "Suno BPM set on all songs. My God is Bigger arrangement is done, and its latest pre-pro mix is up."
    }
  ],

  driveFolder: "https://drive.google.com/drive/folders/1LPrY73uKP7VnGPec14ncnVlhbGjkkgqk",

  drums: {
    player: "Darius Ross",
    rate: "$1,000 for the whole project",
    studio: "Stormy Cooper Media",
    city: "Houston",
    date: "Mon, Jan 4, 2027, 10 AM–6 PM (confirmed)"
  },

  /* Names shown when a stage has no per-song flag (mix / master / atmos). */
  postPlayers: {
    mix: "Rob Hitchcock",
    atmos: "",
    master: "Chris Henderson"
  },

  fiddleFirstCall: "Josh Masters",
  leadVocalists: "James O’Neal or Tanner Bishop",

  songs: [
    {
      id: "taste-of-forever",
      n: 1,
      title: "A Taste of Forever",
      subtitle: "CCM",
      flags: {
        drums: "Darius Ross",
        bass: "Nick Matzke",
        acoustic: "Nick Matzke",
        rhythm: "Nick Matzke",
        gtrEdits: true,
        keys: "Rob Hitchcock",
        leadVox: "Tanner Bishop"
      },
      lyrics: `The sun is smiling, what a beautiful day
Birds singing, kids out to play
I hear ‘em laughing, what a wonderful sound when they’re near
A gentle breeze ripples through my hair
I turn around, catch my baby’s stare
I’ve been waiting for a day like this for so long
When I think of all you’ve done for me
How can I write a better story?

Oh, I think it’s a taste of forever
It feels so good and I gotta believe
There’s a place even better
I’ll never doubt your love for me

So many things need to be done
Today I want to focus on what You’ve begun
So amazing and beautiful all that goes on in our world
When I think of all you’ve done for me
How can I write a better story?
There’s no place I would rather be
Surrounded by all of Your glory`,
      tomNotes: [
        "Upbeat, catchy, feel-good song about heaven. mostly acoustic. Instrumental interlude after 2nd chorus was different from what I wrote. Wouldn’t finish the song that way.",
        "Suno vibe is good. Similar instrumentation to The Lazy Song (Bruno Mars) or I Love the Way You Love Me (jamie grace). Just needs to be catchy, happy, pop’ish",
        "Regarding above, I always envisioned “It feels so good” line being a sing-along line at a concert. Sort of fist pumping vibe (hopefully you know what I mean)",
        "I included chords on chord chart."
      ],
      robNotes: [
        "Forrest Frank vibes",
        "Sampled / real drums",
        "PC is good with 2-chord",
        "Adjust interlude chords, arrangement is fine"
      ],
      /* Latest mix for this song (mp3). When url is set, the card player plays it
         and is labeled "Latest mix"; the Demos list gets a Latest mix link. */
      latestMix: {
        url: "https://www.dropbox.com/scl/fo/n5sorcd4fjaet2c46h6ej/ABFLKYq3Z2iIVOVY7mUVeE8/A%20Taste%20of%20Forever%20arr2.mp3?rlkey=lokcqpj7wa0l4hhfjn2j5448n&dl=1",
        file: "A Taste of Forever arr2.mp3",
        final: true
      },
      demos: {
        latestUrl: "",
        versions: [
          { label: "Latest bounce", url: "", note: "Not linked yet" },
          { label: "Original demo", url: "", note: "In the Drive folder" },
          { label: "Suno flat BPM demo", url: "", note: "In the Drive folder" },
          { label: "All versions", url: "DRIVE", note: "" }
        ]
      },
      done: ["deposit", "suno", "arrange", "click", "finalBounce"]
    },
    {
      id: "dark-horse",
      n: 2,
      title: "The Dark Horse",
      subtitle: "Rock",
      flags: {
        drums: "Darius Ross",
        bass: "Nick Matzke",
        acoustic: "Nick Matzke",
        rhythm: "Nick Matzke",
        gtrEdits: true,
        keys: "Rob Hitchcock (incl. keys solo)",
        leadVox: "James O’Neal"
      },
      lyrics: `You gotta give me a chance
You gotta let me try
I get it when you say you think you’re justified
I’m not the type you were looking for
I’m sure someone’s more qualified
But do they have the passion inside?

I’m the Dark Horse coming, no one sees
The Dark Horse, no thoroughbred
Don’t be surprised at the clever disguise
Let ‘em lose with the favorites instead
I’m the Dark Horse coming, you gotta believe (just wait and see)
When the race is finally run
This Dark Horse is gonna end on top
It’s gonna be so much fun

Before you say “no”
You gotta hear me out
Just give me one more minute to erase any doubts
I promise you’ll be sorry if you let me go
Don’t dwell on what you think I can’t do
There’s not a wall I won’t break through

I understand I’m not the safest bet
But I don’t want you burdened with any regrets
Wouldn’t you rather say you knew it all along?`,
      tomNotes: [
        "Supposed to be a “I can do it” type song. Verses maybe more acoustic, leading to bigger chorus. Last part of song thru outro changed by AI….but you get general idea here",
        "Should we do intro again after first chorus (before second verse)? song is advancing fast. Second verse currently starts at 0:56",
        "Related to above, should we add an extra measure on chord right before chorus (for just the first verse maybe?)",
        "After bridge, I’d like to tweak guitar solo section…..instead of hitting the G7 and C chords, make those A and Dm as well. So A/Dm 3x then Bb, F/A, G, C (don’t climb the ladder here) before final chorus",
        "I kind of like how they handled final chorus (what do you think). Then I imagine doing final chorus just once before going into ending (unless you think we need to hit 2x). In my piano demo, I repeated chorus with more guitar jamming time. Anyway, we just need to decide on best approach",
        "After final chorus, go with the ending on my chord chart (I don’t know what Suno was doing). My approach is kind of different, but I want something unique in most of the songs. Need to decide how many measures those chords should have (probably should be double what I did on demo), but I think ending this way is cool. Last 2 chords is Pinball Wizard intro-ish-----which we could emphasize or not with piano or guitar. Kind of cool too."
      ],
      robNotes: [
        "Catchy, Queen “Don’t Stop Me Now”",
        "Review lyrics, make less wordy in chorus",
        "Figure out ending"
      ],
      /* Current versions for this song (mp3). Unused versions were removed from the site. */
      latestMix: {
        url: "https://www.dropbox.com/scl/fo/n5sorcd4fjaet2c46h6ej/AHnFaSQ3eYw6VqMeqXfwo5E/The%20Dark%20Horse%20verF.mp3?rlkey=lokcqpj7wa0l4hhfjn2j5448n&dl=1",
        file: "The Dark Horse verF.mp3",
        final: true,
        note: "Run-up at end of Chorus 1 and on the last-chorus transition into the epic ending"
      },
      tomNotesDec28: [
        { text: "Instrumental length before the outro (8 bars, or 0 bars as originally written) — addressed in the final pre-production demo.", done: true },
        { text: "Add the run-up at the end of the first chorus leading back into the intro riff, with an extra measure — addressed in the final pre-production demo.", done: true },
        { text: "Tom picked the final pre-production demo — signed off Dec 29.", done: true },
      ],
      demos: {
        latestUrl: "",
        versions: [
          { label: "Latest bounce", url: "", note: "Not linked yet" },
          { label: "Original demo", url: "", note: "In the Drive folder" },
          { label: "Suno flat BPM demo", url: "", note: "In the Drive folder" },
          { label: "All versions", url: "DRIVE", note: "" }
        ]
      },
      done: ["deposit", "suno", "arrange", "click", "finalBounce"]
    },
    {
      id: "my-god-is-bigger",
      n: 3,
      title: "My God is Bigger",
      subtitle: "CCM / Symphonic",
      flags: {
        drums: "Darius Ross",
        bass: "Nick Matzke",
        acoustic: "Nick Matzke",
        rhythm: "Nick Matzke",
        gtrEdits: true,
        keys: "Rob Hitchcock",
        orch: "Dave Hitchcock",
        leadVox: "Tanner Bishop",
        bgVox: "If needed"
      },
      lyrics: `Standing at the foot of the mountain
Don’t know how I’m gonna climb
Never dreamed I’d be in a bind like this
Taking one day at a time
Hard to imagine a more difficult challenge
Never saw myself sinking so low
I need to cling to what I believe
Learn how to let go
There’s only one sure thing I know

My God is bigger
My God is better
My God is stronger
Than anything standing in my way
My God moves mountains (stops rivers)
My God breaks chains
My God is bigger
He is better, He is greater, He is God

Staring at the narrow spot
Don’t know how I’m gonna make my way across
Can’t win, can’t shake the albatross
That’s been weighing me down so long
On my own, making countless tries
Battling demons deep inside
I need to learn to set aside my pride
And learn how to let go
‘Cause there’s only one sure thing I know

So I pray to the Mighty One
Who holds the world in his hand`,
      tomNotes: [
        "Typical worship song. I didn’t like how they handled final chorus after instrumental interlude. Envisioned intro being done differently.",
        "I imagined a more muscular intro than what Suno did, but this song is one where I really want to rely on you guys to make it the best possible CCM-sounding song",
        "I like big choir effect on last chorus---didn’t love how suno did it, but maybe big final chorus and repeat chorus again (perhaps with less lyrics, more musical) on second/final time.",
        "Undecided on how to end. Soft piano? Or strong chords like intro?"
      ],
      robNotes: [
        "CCM, very good",
        "Big orchestral",
        "Change main tag line to “He Reigns”"
      ],
      /* Latest mix for this song (mp3). When url is set, the card player plays it
         and is labeled "Latest mix"; the Demos list gets a Latest mix link. */
      latestMix: {
        url: "https://www.dropbox.com/scl/fo/n5sorcd4fjaet2c46h6ej/ALjtHo57BSlxudFY0WhSWtc/My%20God%20Is%20Bigger%20arr3.mp3?rlkey=lokcqpj7wa0l4hhfjn2j5448n&dl=1",
        file: "My God Is Bigger arr3.mp3",
        final: true
      },
      tomNotesDec28: [
        "Keep the direction of the later version (arr3), especially the big gospel choir sound.",
        "Mix in the guitars as discussed.",
      ],
      demos: {
        latestUrl: "",
        versions: [
          { label: "Latest bounce", url: "", note: "Not linked yet" },
          { label: "Original demo", url: "", note: "In the Drive folder" },
          { label: "Suno flat BPM demo", url: "", note: "In the Drive folder" },
          { label: "All versions", url: "DRIVE", note: "" }
        ]
      },
      done: ["deposit", "suno", "arrange", "click", "finalBounce"]
    },
    {
      id: "theme",
      n: 4,
      title: "Theme to an Imaginary Love Story",
      subtitle: "Instrumental",
      instrumental: true,
      flags: {
        keys: "Rob Hitchcock",
        orch: "Dave Hitchcock",
      },
      lyrics: "",
      tomNotes: [
        "Instrumental. Piano lead with strings accompanying. Doesn’t have to be real strings for our purposes. AI messed up ending a bit.",
        "Overall, Suno did a decent job although mixing could be better. Beautiful but not sappy",
        "I envisioned the ending being more dramatic (F/A, Bbm…Ebm, Bb/D sequence until final chord)…my original demo emphasizes this more than the Suno version",
        "Suno tempo might be a tad fast?"
      ],
      robNotes: [
        "Beautiful instrumental"
      ],
      /* Latest mix for this song (mp3). When url is set, the card player plays it
         and is labeled "Latest mix"; the Demos list gets a Latest mix link. */
      latestMix: {
        url: "https://www.dropbox.com/scl/fo/n5sorcd4fjaet2c46h6ej/ACNfYyu1vSN4BBypMlphufE/Theme%20to%20an%20Imaginary%20Love%20Story%20arr2.mp3?rlkey=lokcqpj7wa0l4hhfjn2j5448n&dl=1",
        file: "Theme to an Imaginary Love Story arr2.mp3",
        final: true
      },
      demos: {
        latestUrl: "",
        versions: [
          { label: "Latest bounce", url: "", note: "Not linked yet" },
          { label: "Original demo", url: "", note: "In the Drive folder" },
          { label: "Suno flat BPM demo", url: "", note: "In the Drive folder" },
          { label: "All versions", url: "DRIVE", note: "" }
        ]
      },
      done: ["deposit", "suno", "arrange", "click", "finalBounce"]
    },
    {
      id: "southern-star",
      n: 5,
      title: "My Southern Star",
      subtitle: "Country / folk",
      flags: {
        drums: "Darius Ross",
        bass: "Nick Matzke",
        acoustic: "Nick Matzke",
        rhythm: "Nick Matzke",
        gtrEdits: true,
        keys: "Tom Houck",
        leadVox: "James O’Neal"
      },
      lyrics: `When storm clouds covered the sun
I never thought I’d be the one
Torn away from things most important to me
It’s scary when hope is gone
You’re sick of hearing “it’s darkest before dawn”
It’s hard to believe and then suddenly

Oh, Rhonda, you came along
Stepped into my life like a sweet song
In the middle of the night, a shining light
I needed you then (now)
You needed me, too
A miracle only God could do
Oh, Rhonda My Southern Star

As the days fade away to years
It’s easy to forget the fears
Taking for granted the wonderful life we share
But the story isn’t over yet
Nothing’s changed since the rainy night we met
Those feelings back then still ring so true

Final chorus:
Oh, Rhonda, this is “Your Song”
Now it seems like you’ve been here all along
Through the days and nights, a shining light….`,
      tomNotes: [
        "I’d like to make this song work somehow even if not ready now. It’s written for my wife. Was thinking maybe a southern rock ballad vibe somehow. Piano emphasis in intro and outro and the musical bridge where AI completely ignored what I did. They also kept guitar solo going into chorus (which I didn’t do). Supposed to end at 3:30.",
        "Instrumental Bridge should be piano solo which goes to final chorus (Suno added some long fancy guitar solo----I did not like, way too long). I would prefer piano solo like in my original demo going into final chorus which is stripped down (unlike say hello) and then come back full band at “in the middle of the night….”",
        "I don’t think (and don’t really want) this song has to sound too country. Two songs worth taking a quick listen to are Elton’s “Amazes Me” and “Porch Swing in Tupelo.” I’m not saying this is what it should sound like, but they both seem to have a southern feel---“Amazes” doesn’t sound country at all, and “Porch Swing” has a southern, slight country vibe. Again, these aren’t perfect examples, but at least are discussion starters",
        "Suno changes my ending and then starts songs over again at the end. Lol. Not supposed to do any of that"
      ],
      robNotes: [
        "Country power ballad",
        "Pretty strong"
      ],
      /* Current mix for this song (mp3). Unused versions were removed from the site. */
      latestMix: {
        url: "https://www.dropbox.com/scl/fo/n5sorcd4fjaet2c46h6ej/AFYs0ItlEXYcIdw6b1ArGoA/My%20Southern%20Star%20verC.mp3?rlkey=lokcqpj7wa0l4hhfjn2j5448n&dl=1",
        file: "My Southern Star verC.mp3",
        final: true,
        note: "Piano outro with missing C bar added"
      },
      tomNotesDec28: [
        { text: "Full-band ending is now correct.", done: true },
        { text: "Add the missing bar (a C chord) to the piano outro — addressed in the final pre-production demo.", done: true },
        "Probably don’t retard until the final G chord.",
      ],
      demos: {
        latestUrl: "",
        versions: [
          { label: "Latest bounce", url: "", note: "Not linked yet" },
          { label: "Original demo", url: "", note: "In the Drive folder" },
          { label: "Suno flat BPM demo", url: "", note: "In the Drive folder" },
          { label: "All versions", url: "DRIVE", note: "" }
        ]
      },
      done: ["deposit", "suno", "arrange", "click", "finalBounce"]
    },
    {
      id: "say-hello",
      n: 6,
      title: "Say Hello to Jesus",
      subtitle: "CCM",
      flags: {
        drums: "Darius Ross",
        bass: "Nick Matzke",
        acoustic: "Nick Matzke",
        rhythm: "Nick Matzke",
        gtrEdits: true,
        keys: "Rob Hitchcock",
        leadVox: "Tanner Bishop"
      },
      lyrics: `You say you want someone to always love you, always care
You say you want someone who will always be there, don’t matter where
A friend to hold tight through the ups and downs of life
He’s right before your eyes

Say Hello to Jesus
The one you’re looking for
He wants to be your Savior
He’s everything and more
He wants to be your Teacher
Unclip your wings and soar
Say Hello to Jesus
He’s Everything and More

You see the endless rows of faceless names, they look the same
You search for meaning but it just seems like an endless game
You long to be great
Can’t seem to find your place
He’s right before your eyes

Can you believe the King wants you now
The One the angels sing about and every knee will bow
He wants you by His side, to take you for a ride
He’s reaching out to you
Your future’s overdue`,
      tomNotes: [
        "Worship song. Piano originally an octave lower and continues that approach in the verses. But open to discussion. Bridge supposed to transition into big chorus.",
        "Original inspiration musically was a MercyMe song called Finally Home. I’m not saying it should sound like this, but just FYI in case it sparks any ideas.",
        "Mellow outro after big final chorus"
      ],
      robNotes: [
        "Good for Tanner",
        "Interesting changes and vibes"
      ],
      /* Current mix for this song (mp3). Unused versions were removed from the site. */
      latestMix: {
        url: "https://www.dropbox.com/scl/fo/n5sorcd4fjaet2c46h6ej/AL696HPI_mKkS-TH_bwtDR8/Say%20Hello%20to%20Jesus%20verc.mp3?rlkey=lokcqpj7wa0l4hhfjn2j5448n&dl=1",
        file: "Say Hello to Jesus verc.mp3",
        final: true,
        note: "Chorus 3 with choke – acoustic pulled back"
      },
      tomNotesDec28: [
        { text: "Use the final pre-production demo.", done: true },
        "Keep the emphasis on “Savior.”",
        "Use the drumming approach from the original Suno version in the first verse and chorus. Discuss this with Darius.",
      ],
      demos: {
        latestUrl: "",
        versions: [
          { label: "Latest bounce", url: "", note: "Not linked yet" },
          { label: "Original demo", url: "", note: "In the Drive folder" },
          { label: "Suno flat BPM demo", url: "", note: "In the Drive folder" },
          { label: "All versions", url: "DRIVE", note: "" }
        ]
      },
      done: ["deposit", "suno", "arrange", "click", "finalBounce"]
    },
    {
      id: "i-wonder",
      n: 7,
      title: "I Wonder What You’re Thinking",
      subtitle: "Synth rock",
      cut: true,
      note: "Cut (Dec 28)",
      stageNotes: {
        deposit: "No deposit received for this song."
      },
      flags: {
        drums: "Darius Ross",
        bass: "Nick Matzke",
        acoustic: "Nick Matzke",
        rhythm: "Nick Matzke",
        gtrEdits: true,
        keys: "Rob Hitchcock",
        leadVox: "James O’Neal"
      },
      lyrics: `A conversation goes nowhere fast
It never used to be this way, you always had so much to say
Can’t erase a mistake of the past
It’s nothing like it used to be, not how it’s supposed to be
I thought you understood the choices I made

A midnight breeze gives no relief
Sweat dripping off my brow, my head really swimming now
Haven’t seen your face in weeks
They tell me you’re so busy, that you’re really not ignoring me
I know you’re disappointed with the choices I made
Love is complicated, a steep price has been paid

I wonder what you’re thinking when you look at me
I want to believe you still love me
I wonder what you’re thinking when you walk away
Do you feel betrayed?
Are you just saying the words I want to hear
But you don’t really care

Guess I missed obvious signs
Can’t stand the possibility that you’re really leaving me
Two minds, so much alike
What’s it done to me and you, apologies long overdue
I should have seen this coming
Can’t say I wasn’t warned
Losing one was bad enough
How much must I endure?

The first time you called my name
The first time I felt your hair
The first time you kissed me on the cheek
That’s what I remember`,
      tomNotes: [
        "Dark. About a son who turns against his father. AI makes it sound very 80s. Not really the intent. I would do the first half of the verses differently musically. Needs a better transition to chorus. Bridge after second chorus/guitar solo was supposed to be Dixieland jazz (an abrupt flashback to happier times), but AI did it differently. Open to thoughts on this of course.",
        "I have some definite ideas about how to rhythemically handle the verse. Hard to explain in writing, but I’ll try. Eb chords are single sustain notes for guitars/synth, just kick or cymbol or something underneath. Then they jam on the Gms chords with a lot more energy. Repeat. When you get to the F chords, I feel like percussion/rhythm should change again. Sort of a syncopated drum beat (hard to explain in writing!). Then Chorus needs to have a different feel, rocking for sure.",
        "Not a fan of the vocal on suno. Tears for Fears—lol. Probably good for James’ flexibility so we can find the right voice",
        "The flashback section (“the first time…”). This was originally supposed to have a much different feel since it’s a flashback to a much happier time long ago. I originally wanted (because I’m a big fan) a new orleans style dixie jazz section here with horns I know we’re not doing that. Just need to figure out how to make it good.",
        "Suno changed ending too---need to decide how to do last verse. Full verse or modified first verse?",
        "Probably easier to talk about this one live---lol"
      ],
      robNotes: [
        "Synthwave and The Killers",
        "Very good"
      ],
      tomNotesDec28: [
        "Bigger project to get right — bagged for now, hopefully revisit in the future.",
      ],
      demos: {
        latestUrl: "",
        versions: [
          { label: "arr3 — Cut (Dec 28)", url: "https://www.dropbox.com/scl/fo/n5sorcd4fjaet2c46h6ej/AIiUvVBSgk9LaqUfVpy1ImI/I%20Wonder%20What%20You%27re%20Thinking%20arr3.mp3?rlkey=lokcqpj7wa0l4hhfjn2j5448n&dl=1", linkLabel: "Open in Dropbox", note: "" },
          { label: "Latest bounce", url: "", note: "Not linked yet" },
          { label: "Original demo", url: "", note: "In the Drive folder" },
          { label: "Suno flat BPM demo", url: "", note: "In the Drive folder" },
          { label: "All versions", url: "DRIVE", note: "" }
        ]
      },
      done: ["suno", "arrange"]
    },
    {
      id: "always-always-beautiful",
      n: 8,
      title: "Always Always Beautiful",
      subtitle: "Duet",
      note: "Confirmed · Deposit Received",
      stageNotes: {
        deposit: "$500 deposit received Dec 31, 2026."
      },
      /* Instrumentation matches Say Hello to Jesus. */
      flags: {
        drums: "Darius Ross",
        bass: "Nick Matzke",
        acoustic: "Nick Matzke",
        rhythm: "Nick Matzke",
        gtrEdits: true,
        keys: "Rob Hitchcock",
        leadVox: "James O’Neal"
      },
      lyrics: "",
      /* Current versions for this song (mp3). Unused versions were removed from the site. */
      latestMix: {
        url: "https://www.dropbox.com/scl/fo/n5sorcd4fjaet2c46h6ej/ALSWtyJFBgQ5WPR-znv81-g/Always%20Always%20Beautiful%20verD.mp3?rlkey=lokcqpj7wa0l4hhfjn2j5448n&dl=1",
        file: "Always Always Beautiful verD.mp3",
        final: true,
        note: "Extended outro – a cappella ending"
      },
      tomNotesDec28: [
        { text: "Keep the length of the original extended outro.", done: true },
        { text: "Make the ending cleaner: a single sustained note, or possibly a cappella “for me” (Tom is not sure about the a cappella ending) — addressed in the final pre-production demo.", done: true },
        { text: "Tom picked the final pre-production demo — signed off Dec 29.", done: true },
      ],
      demos: {
        latestUrl: "",
        versions: [
          { label: "Duet demo (earlier)", url: "https://www.dropbox.com/scl/fi/zdap4e7ibgk1bs8ysqhlv/Always-Always-Beautiful-duet.mp3?rlkey=acqmtx8zxxxaboujud43hn1x6&dl=1", linkLabel: "Open in Dropbox", note: "" },
          { label: "Latest bounce", url: "", note: "Not linked yet" },
          { label: "Original demo", url: "", note: "In the Drive folder" },
          { label: "Suno flat BPM demo", url: "", note: "In the Drive folder" },
          { label: "All versions", url: "DRIVE", note: "" }
        ]
      },
      done: ["deposit", "suno", "arrange", "click", "finalBounce"]
    }
  ],

  /* ---------------------------------------------------------------------------
     Financials (bottom of the dashboard, before the footer).
     One line-item payment schedule table with five columns:
     Line Item | Who / Details | When Due | Paid | Still Due
     The confirmed 7 songs (01–06 and 08) are listed in date order.
     Cut songs are listed below that at $0.
     Amounts are plain numbers in dollars; the page formats them as $3,000.
     A text amount (e.g. "Quote TBD") is shown as written.
     Leave financials out to hide the section.
     --------------------------------------------------------------------------- */
  financials: {
    title: "Payment Schedule & Financials",
    columns: ["Line Item", "Who / Details", "When Due", "Paid", "Still Due"],
    confirmed: {
      title: "Confirmed 7 Songs (Songs 01–06 and 08)",
      rows: [
        { item: "Producer’s Fee — Deposit", who: "Rob Hitchcock · 7 songs × $500 (half of $1,000/song)", when: "Paid Nov 23, 2026 (6 songs) & Dec 31, 2026 (Always Always Beautiful)", paid: 3500, due: 0 },
        { item: "Drums", who: "Darius Ross · whole project", when: "Mon, Jan 4, 2027, 10 AM–6 PM (confirmed)", paid: 0, due: 1000 },
        { item: "Drum Studio", who: "Stormy Cooper Media · full day", when: "Mon, Jan 4, 2027, 10 AM–6 PM (confirmed)", paid: 0, due: 800 },
        { item: "Bass, Acoustic & Electric Guitars", who: "Nick Matzke · 6 songs × $300 (01, 02, 03, 05, 06, 08; excludes Theme)", when: "Jan 5–14, 2027 (confirmed)", paid: 0, due: 1800 },
        { item: "Lead Vocals — Tanner Bishop", who: "3 songs × $300 (Taste of Forever, My God is Bigger, Say Hello to Jesus)", when: "Session 1 Jan 14, 2–6 PM (confirmed); session 2 Jan 11 half day (pending confirmation): MGIB lead plus one more track.", paid: 0, due: 900 },
        { item: "Lead Vocals — James O’Neal", who: "3 songs × $400 (The Dark Horse, My Southern Star, Always Always Beautiful)", when: "Session 1 Jan 14, 10 AM–2 PM (confirmed); session 2 February, date TBD.", paid: 0, due: 1200 },
        { item: "Co-Lead Vocal — Simone Gundy", who: "08 Always Always Beautiful · Simone Gundy", when: "Jan 14 at Stormy Cooper (with James)", paid: 0, due: 400 },
        { item: "Background Vocals — Simone Gundy", who: "03 My God is Bigger · Simone Gundy", when: "Jan 14 at Stormy Cooper (with James)", paid: 0, due: 200 },
        { item: "Vocal Studio", who: "Stormy Cooper Media · 2 full days @ $800/day (4 sessions)", when: "Jan 14, 10 AM–6 PM (confirmed); Jan 11 half day (pending confirmation); remaining vocals in February.", paid: 0, due: 1600 },
        { item: "Keys & Sampling", who: "Rob Hitchcock · 6 songs × $200 (Tom plays piano on My Southern Star — $0)", when: "Jan 17–25, 2027 (proposed, remote)", paid: 0, due: 1200 },
        { item: "Orchestration", who: "Dave Hitchcock · 2 songs (My God is Bigger, Theme)", when: "Prior to mixdown", paid: 0, due: 750 },
        { item: "Solos & Re-amping", who: "Nick Matzke · in-person session at Hendyamps", when: "Feb 1–14, 2027 (proposed, Richmond)", paid: 0, due: 300 },
        { item: "Hendyamps Studio", who: "6 hrs @ $85/hr (Nick solos/re-amping + Tom’s piano for My Southern Star)", when: "Feb 1–14, 2027 (proposed, Richmond)", paid: 0, due: 510 },
        { item: "Producer’s Fee — Balance", who: "Rob Hitchcock · 7 songs × $500 remaining", when: "Between final edits & mixdown (second half of Feb)", paid: 0, due: 3500 },
        { item: "Mixing", who: "Rob Hitchcock · 7 songs × $350", when: "Feb 15–28, 2027 (proposed, Nashville)", paid: 0, due: 2450 },
        { item: "Dolby Atmos Mix", who: "Nick Matzke · 7 songs × $150", when: "Post-mix / mastering", paid: 0, due: 1050 },
        { item: "Mastering", who: "Chris Henderson · 7 songs × $50", when: "Final delivery", paid: 0, due: 350 },
        { item: "Background Vocals — James O’Neal", who: "03 My God is Bigger · James O’Neal", when: "Jan 14 at Stormy Cooper", paid: 0, due: 200 }
      ],
      total: { label: "Confirmed 7-Song Total", paid: 3500, due: 18210, total: 21710 }
    },
    cut: [
        { item: "07 I Wonder What You’re Thinking", who: "Cut (Dec 28) — no deposit received", when: "—", paid: 0, due: 0 }
    ]
  },

  /* ---------------------------------------------------------------------------
     January – February 2027 Production Calendar (bottom of the dashboard).
     months: calendar grids to draw (month is 1–12).
     milestones: listed beside/below the grids, in order.
       kind:  "booked" (single day), "range" (date range), or "week" (whole weeks).
       status: "confirmed" (solid fill) or "proposed" (checkered fill, dashed border).
       from / to: "YYYY-MM-DD" (inclusive). For "week", the whole week
       (Monday–Sunday) around that date is shaded.
       A day with any confirmed milestone is drawn solid; if proposed
       milestones also fall on it, a small checkered corner marks them.
       except: dates a milestone does not mark.
       blackouts: dates Rob is unavailable, drawn blacked out.
     Leave calendar out to hide the section.
     --------------------------------------------------------------------------- */
  calendar: {
    title: "January – February 2027 Production Calendar",
    months: [
      { year: 2027, month: 1 },
      { year: 2027, month: 2 }
    ],
    pace: {
      title: "Project pace",
      items: [
        { when: "First half of January", what: "drums, remote guitars, orchestration, and some vocals." },
        { when: "Second half of January", what: "remote keys, and any revision to above elements." },
        { when: "First half of February", what: "Hendyamps piano / lead guitar session, any remaining vocals." },
        { when: "Second half of February", what: "final edits, and mixing at the studio in Nashville." }
      ]
    },
    milestones: [
      { kind: "booked", status: "confirmed", from: "2027-01-04", to: "2027-01-04", when: "Mon, Jan 4, 10 AM–6 PM (Booked)", what: "Drums at Stormy Cooper Media — Darius Ross. Click/guide tracks sent to Darius and the Stormy Cooper engineer." },
      { kind: "range", status: "confirmed", from: "2027-01-05", to: "2027-01-14", when: "Jan 5–14", what: "Nick Matzke tracking bass, acoustic & electric guitars (remote)" },
      { kind: "range", status: "proposed", from: "2027-01-11", to: "2027-01-11", when: "Mon, Jan 11 (half day, pending confirmation)", what: "Tanner Bishop vocal session 2 — half day at Stormy Cooper Media, pending confirmation, to track the lead on My God is Bigger plus one more track." },
      { kind: "booked", status: "confirmed", from: "2027-01-14", to: "2027-01-14", when: "Thu, Jan 14, 10 AM–6 PM (Booked)", what: "Vocals at Stormy Cooper Media — James O’Neal 10 AM–2 PM, with Simone Gundy tracking alongside James on her co-lead for Always Always Beautiful and her background vocals for My God is Bigger; Tanner Bishop 2–6 PM. James also tracks background vocals on My God is Bigger. James’s second session is in February, date TBD." },
      { kind: "range", status: "proposed", from: "2027-01-01", to: "2027-01-15", when: "Jan 1–15 (first half of January)", what: "Orchestration — Dave Hitchcock (remote)" },
      { kind: "range", status: "proposed", from: "2027-01-16", to: "2027-01-31", when: "Jan 16–31 (second half of January)", what: "Revisions to drums/guitars/orchestration/vocals as needed" },
      { kind: "range", status: "proposed", from: "2027-01-17", to: "2027-01-25", when: "Jan 17–25", what: "Keys & sampling — Rob Hitchcock (remote; can be done on blackout days)" },
      { kind: "range", status: "proposed", from: "2027-02-01", to: "2027-02-14", when: "Feb 1–14 (first half of February)", what: "Hendyamps Studio 6-hr session in Richmond (Nick Matzke lead guitar solos & re-amping + Tom Houck piano on My Southern Star); any remaining vocals at Stormy Cooper Media" },
      { kind: "range", status: "proposed", from: "2027-02-15", to: "2027-02-28", when: "Feb 15–28 (second half of February)", what: "Final edits, and mixing at the studio in Nashville" }
    ],
    /* Dates Rob is unavailable. They are drawn blacked out, ahead of any
       other marking on that day. reason: "tour/travel" or "recording". */
    blackouts: [
      { from: "2027-01-13", to: "2027-01-13", reason: "potential Bottomland rehearsal" },
      { from: "2027-01-15", to: "2027-01-17", reason: "tour/travel" },
      { from: "2027-01-20", to: "2027-01-21", reason: "tour/travel" },
      { from: "2027-01-22", to: "2027-01-23", reason: "tour/travel; moving" },
      { from: "2027-01-24", to: "2027-01-25", reason: "moving" },
      { from: "2027-01-28", to: "2027-01-31", reason: "tour/travel" },
      { from: "2027-02-02", to: "2027-02-04", reason: "recording" },
      { from: "2027-02-06", to: "2027-02-07", reason: "tour/travel" },
      { from: "2027-02-26", to: "2027-02-27", reason: "tour/travel" }
    ],
    /* Dates the studio is unavailable. Rob's own blackouts take precedence if both apply. */
    studioBlackouts: [
      { date: "2027-01-07", label: "Stormy Cooper Media unavailable" },
      { date: "2027-01-18", label: "Stormy Cooper Media unavailable" },
      { date: "2027-01-19", label: "Stormy Cooper Media unavailable" }
    ],
    /* Half days: Rob is available in the afternoon only (morning unavailable). */
    halfDays: [
      { date: "2027-01-10", part: "pm", title: "Rob available afternoon only (half day)" }
    ],
    blackoutNote: {
      when: "Blacked-Out / Unavailable Dates",
      what: "Rob unavailable: Jan 13, Jan 15–17, Jan 20–25 (moving Jan 22–25), Jan 28–31, Feb 2–4, Feb 6–7, Feb 26–27. Half day (afternoon only): Jan 10.",
      studio: "Stormy Cooper unavailable: Jan 7, 18, 19"
    }
  },
};

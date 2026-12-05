let poetry = []


const pages = [
  `The heavy bandwagon with trumpet lead,
Taken down the street by one finest steed.
The loud blare, blast, or fanfare—
Call it a toot amidst the drum snare.
As past it goes, the silent it goes;
Then I am alone with my quiet and woes.
Some past sorrows, some future fears,
Half— unexplained gloom without tears.
Someday, when the bandwagon’ s sounds dim,
It’s flowers, perfume, and rhythm.
The joy of today and tomorrow’s toy
Exists— even the unexplained joy.`,
  `Until my land isn't free how can i be at peace?
A high ache strikes my heart without any ease
Everytime I imagine my own life's dream
I realise I am an exiled man overseas
Simply put, we are at our enimie's mercy
Or you can ev'r drown in invented Leagalese
Sorrounded by natures strong hues, yet sits
in wait in our hearts: the red banner on a cotton peice
If the enemy were to take something ours
It will pace far away like a wild bird at release
My culture, my dreams, and my nation are at stake
They far excel for each of us beyond your offered two rupees`,
  `Sitting on a bank for the odd month’s save,
In midst of nature’s own musical octave.
Drip by drip, the opera moves towards the end—
Enough for one to be a pilgrim, and one to be a knave.
No infinite music in this world of six directions;
It has no ability to bereave, no ability to waive.
Blooming steppe’s red poppy amidst the blue towers—
Isn’t it perfect for man’s short reprieve?
Is the gloom in the blue-bloom days nostalgia,
Or is it the three-lived man’s ancient crave?
Very thick is the static man’s sheath;
Of no use is the strong man’s heave.
Wild tulips from the very soil I grew from
Like the day of gloom and the Eid day's eve.`,
`Mystic import by that Alexandrian Jew Philo
Changed the clear words of our every folio
Outnumbered in their nation: the holy company
Shunned every relation with the great imbroglio
You ask me what the worship is all about?
The ceremonious show for the total ossequio
How can the worship be for a servant?
Unsanctioned, failable, undeserving sprito
Via the representatives came the benedicto
With the promised one ended the great fluvio 
One after another prophets proved the religion 
Some established sub sole paradiso e inferno
The Law lays a veil in the evil man's heart 
The clear lamp shines to them a flashing lampo`,
`Oh the pale white boy moonstruck, flowerstruck
And the glory glory days all used up
The old wore out track leads to Rome
The dream 's every plot all lead to the home
I am all familiar with the long time 's wretch
But the Poet 's pain did dilute over a stretch
Now the shortness all manifest of the stay
A little below 3 months or just 3 months to say
Hope the stay will all exhaust up in this sweet rain
And flowers & poetry, its rhyme & refrain`,
`Your eyes sure do cast a spell
To make a fair spoil's sell
Not today, I repeat, not today
What will happen, I can't tell?
Do you know the sunny morning's scene?
An ornament to it, you will fit well
The gold chain on the fair chest
Many hues apart, contrast almost parallel
You could be a fairy or an angel
Or a femme fatale for my quell`,
`Take this Moonshine and make it wine
A single drop of blood stains it wine-red
Don't give to my heart love's any sign
A single drop of blood stains it wine-red

Come at me without anything in mind
I am but too familiar with this kind
I am but to catch them by design 
A single drop of blood stains it wine-red

I know the weight of this tiny smidge 
I have to burn this scary lovely bridge
I have to go, it's already past nine
A single drop of blood stains it wine-red

You decive yourself, now you do others
Is that why you come out of mothers
Taking a white coat to the malign line 
A single drop of blood stains it wine-red`,
`I saw her, as young I was; or a little more,
with the announcer, for her coming's mention;

Then, for years, our exchange was numbered,
that's all I know, till the first chapter's conclusion;

her horns through my heart; then, my isolation;

Healer, rescuer, her role was;
her eyes, a symbol of fascination!

This line of love, could be punctuated abrupt;
no need, for it's completion!!!

I, too, fell for a face;
adores the unadored in nightly adoration`,

`Your image now is too rare to come by
Alas, I had drowned in my own shy

Bubbles, wine, tavern and all the metaphors I have
Of what use in this song of you & I

; ; ; ; ; ; ; ; ; ; ; ; ; ; 
; ; ; ; ; ; ; ; ; ; ; ; ; ; 

Mahogany's burl & thy arched back
& an aura of your rose-breathed sigh

Your teeth pearls fixed in a red crystal
I fancy thy hair where my flowers may lie

On the brink of insanity; in-between 
No pain hurts; no gains apply`

]

for (let i = 0; i < pages.length; i++) {
    const poem = { couplets: [[]] }
    const lines = pages[i]
        .split("\n")
        .map(s => s.trim())
    
    if (lines.includes("")) {
        for (const line of lines) {
            if (line === "") {
                if (poem.couplets[poem.couplets.length - 1].length > 0) {
                    poem.couplets.push([])
                }
                continue
            }
            poem.couplets[poem.couplets.length - 1].push(line)
        }
    } else {
        for (const line of lines) {
            if (poem.couplets[poem.couplets.length - 1].length === 2) {
                poem.couplets.push([])
            }
            poem.couplets[poem.couplets.length - 1].push(line)
        }
    }

    if (poem.couplets[poem.couplets.length - 1].length === 0) {
        poem.couplets.pop()
    }

    poetry.unshift(poem)
}
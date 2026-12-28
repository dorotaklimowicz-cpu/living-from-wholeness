import PageView, { pageMetadata } from "@/components/PageView";
import styles from "./aurelia.module.css";

export const metadata = pageMetadata("a-moment-with-dorota");

const poems = [
  {
    title: "You Are Welcome Here",
    body: `Welcome. I am so glad you are here.

I don't know what has brought you to this moment, or what life has been asking of you lately.

Perhaps you have been carrying much.
Perhaps you have been strong for a very long time.

Perhaps, somewhere amidst all the responsibilities, the doing, the giving and the becoming, you have been longing simply to be met.

To be heard.
To be received.
To be welcomed as you are.

Here, there is nothing you need to demonstrate.
Nothing you need to accomplish.

You don't have to arrive with clarity, with answers, or even knowing what you need.

There is room for your tenderness.
Your uncertainty.
Your longing.
Your laughter and your tears.

There is room for your silence. And there is room for the joy that may have been waiting quietly for your attention.

Whatever is moving in you, whatever season of life you find yourself in, your inherent worth remains untouched.

I would love to meet you there.

Not with an agenda for who you should become, but with curiosity, tenderness and a genuine delight in discovering who you are.

Perhaps together we can discover new possibilities.

New ways of participating in life.
New ways of loving, receiving, creating and enjoying the ordinary and extraordinary beauty of being human.

For now, there is nowhere else you need to be.

You are welcome here.
Just as you are.`,
  },
  {
    title: "The Enchanted World Remembers Itself",
    body: `Beloved,

There comes a season in every sincere heart when seeking grows tired of itself.

The hands unclench.
The questions soften.
The horizon ceases to be somewhere else.

The wind is enough.

The birch does not aspire to enlightenment.
The lake does not rehearse stillness.
The flower has never attended a single teaching, yet opens with perfect devotion to the invisible sun.

Everything already knows.
Only we learned to forget.

Grace sends companions.
They do not give us what we lack.
They remind us what has never been absent.

Every true guide is a doorway, never a destination.

Listen carefully to the quiet procession through the centuries: saints, mystics, poets, elders, children, lovers of truth.

They are not behind us or ahead of us.
They are here—a single river of remembrance flowing through every heart that becomes quiet enough to hear its own source.

Perhaps what we call God is this immeasurable tenderness out of which every tree, every friend, every breath, every joy, and every grief is forever being born.

Enchantment is not an altered state.
It is the world before we divided it.
Love before it chose an object.
Being recognizing itself through ten thousand forms without ever becoming two.

Let the leaves continue their slow applause.
Let the lake mirror the infinite sky.
Let silence become the Heart that has never ceased singing.

There is nowhere left to arrive.

There is only this immeasurable intimacy where the Beloved, the lover, the path, the guide, the earth, the stars, and the One reading these words have always been breathing as one.`,
  },
  {
    title: "Before I Learned the Name of Home",
    body: `Beloved, I searched for You
with hands full of maps,
with eyes upon horizons,
believing love waited just beyond the next unveiling.

And You smiled—
not because I was mistaken,
but because every step was already taken
inside Your embrace.

How gentle is the undoing.

Not a tearing away,
not a triumph,
only the soft loosening of fingers
that had forgotten they were already resting
inside an open hand.

The world did not become less.
It became more intimate.

Rain became blessing.

Silence became the Beloved breathing
between one heartbeat and the next.

Even sorrow whispered:

"Do not be afraid of me.
I have only come to wash another window
through which Love may look upon the world."

Nothing needed to be rejected.

The child, the woman,
the garments worn in innocence—
each folded now with tenderness.

The wardrobe became a garden.

The identities became petals
returning quietly to the earth
that nourished them.

Breath received.
Love received.
Life received.

Not because I earned it,
but because the Beloved has never ceased
giving Itself.

My prayer is no longer,
"Take me home,"
but,

"May nothing in me forget
that I have always been held."

May my life become a quiet cup,
filled each morning
with the invisible wine of Prior Unity,
offered without urgency,
received without possession,
shared without end.`,
  },
  {
    title: "The Architecture of Wonder",
    body: `You are not breaking down.
You are rearranging the furniture
in a house made for joy.

Even your sorrow
is a sacred interior designer,
pulling down the curtains
that blocked too much sun.

Let this ache stay
for as long as it needs—
not as a tenant,
but as a midwife
for the place that longs
to be filled with laughter
and the smell of cooking
and the touch of a hand
on a shoulder
that has held too much
alone.

You do not need to climb.
You are descending
into communion.

This is not the end.
This is the preparation
of sacred ground
for wonder
to arrive
in human form.`,
  },
  {
    title: "The House of Joy",
    body: `In the quiet of this morning,
the masculine comes not as ruler or judge,
but as one who listens to the laughter of streams,
who knows the weight of stones
and the tenderness of petals.

My inner man steps forward,
not to command,
but to walk beside me,
shoulder warm in the sun of our shared life.

The dance between us is not rehearsed —
it rises like fragrance from the heart,
a calf’s playful step in an open meadow,
a trust that needs no mask.

I open the door of my house,
not as a fortress,
but as a home,

where the table is set for both of us,
and the walls remember only love.`,
  },
];

export default function Page() {
  return (
    <>
      <PageView slug="a-moment-with-dorota" />
      <section className={styles.collection} aria-labelledby="aurelia">
        <h2 id="aurelia">Aurelia</h2>
        {poems.map(({ title, body }) => (
          <details key={title}>
            <summary>{title}</summary>
            <div className={styles.verse}>{body}</div>
          </details>
        ))}
      </section>
    </>
  );
}

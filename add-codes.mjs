const codes = [
  {
    code: "MYKDRAMABUDDY",
    recipient_name: "Godpower",
    message: `Godpower,

First of all… my official K-drama buddy deserves his own code. That alone should tell you something.

Out of all the people I could be analyzing plot twists with, debating characters, and reacting to "did that really just happen?!" moments… it's you. And I don't take that lightly.

But beyond the dramas and the inside jokes, I really value you.

You're the kind of person who makes simple things feel special. Conversations don't feel forced. Laughter doesn't feel rare. And even silence feels comfortable.

I appreciate your mind. I appreciate your energy. I appreciate the way you show up even in the small ways.

Life can be busy, and people can drift, but I'm genuinely grateful we share this little corner of connection.

You're more than just my K-drama buddy.
You're someone I respect, enjoy, and value deeply.

Don't ever think that goes unnoticed.

Happy Valentine's Day, Godpower. ❤️`,
    type: "private"
  },
  {
    code: "THUG2",
    recipient_name: "Blessing Etura",
    message: `Blessing Etura,

It's funny how some people just feel easy to be around. No pressure, no pretending just warmth.

That's what you feel like to me.

There's something about your presence that's calm and grounding at the same time. Conversations with you don't feel heavy they feel natural. And that's rare.

I genuinely enjoy the energy you bring. The way you think, the way you respond. The little moments that make me smile without even trying to.

I don't know exactly where this friendship will go yet… but I do know I'm looking forward to building something amazing with you. Something steady. Something intentional. Something real.

No pressure. No rush. Just two people choosing to grow a beautiful connection.

And I'm excited about that.

I'm really glad it's you.

Happy Valentine's Day, Blessing. ❤️

— Magnus Imam`,
    type: "private"
  }
];

async function addCodes() {
  for (const code of codes) {
    try {
      const res = await fetch("https://heart-key.vercel.app/api/codes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(code)
      });
      const data = await res.json();
      console.log(`Added ${code.code}:`, data);
    } catch (err) {
      console.error(`Failed ${code.code}:`, err);
    }
  }
}

addCodes();

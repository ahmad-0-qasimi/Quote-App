  const quote = [
    {
      text: "“Yesterday is history, tomorrow is a mystery, today is a gift of God, which is why we call it the present.”",
      author: "— Bill Keane",
    },
    {
      text: "“I have not failed. I've just found 10,000 ways that won't work.”",
      author: "— Thomas A. Edison",
    },
    {
      text: "“Respect other people's feelings. It might mean nothing to you, but it could mean everything to them.”",
      author: "— Roy T. Bennett",
    },
    {
      text: "“Nothing is impossible, the word itself says 'I'm possible'!”",
      author: "— Audrey Hepburn",
    },
    {
      text: "“Live as if you were to die tomorrow. Learn as if you were to live forever.”",
      author: "— Mahatma Gandhi",
    },
    {
      text: "“The future belongs to those who believe in the beauty of their dreams.”",
      author: "— Eleanor Roosevelt",
    },
    {
      text: "“No amount of regretting can change the past, and no amount of worrying can change the future.”",
      author: "— Roy T. Bennett",
    },
    {
      text: "“Not all those who wander are lost; some find home in every step.”",
      author: "— J.R.R. Tolkien",
    },
    {
      text: "“You are not a drop in the ocean; you are the ocean in a drop.”",
      author: "— Rumi",
    },
    {
      text: "“Hope is the thing with feathers, that perches in the soul.”",
      author: "— Emily Dickinson",
    },
    {
      text: "“In the middle of winter, I found within me, an invincible summer.”",
      author: "— Albert Camus",
    },
    {
      text: "“Do not go where the path may lead; go instead where there is no path, and leave a trail.”",
      author: "— Ralph Waldo Emerson",
    },
    {
      text: "“And when you want something, all the universe conspires in helping you to achieve it.”",
      author: "— Paulo Coelho",
    },
    {
      text: "“To love oneself, is the beginning of a lifelong romance.”",
      author: "— Oscar Wilde",
    },
    {
      text: "“You are your best poem, write it with courage and love.”",
      author: "— Anonymous",
    },
    {
      text: "“Happiness is not something ready made; it comes from your own actions.”",
      author: "— Dalai Lama",
    },
    {
      text: "“Stars can’t shine without darkness, and neither can we.”",
      author: "— Anonymous",
    },
    {
      text: "“Don’t count the days; make the days count.”",
      author: "— Muhammad Ali",
    },
    {
      text: "“A flower does not think of competing; it just blooms.”",
      author: "— Zen Proverb",
    },
    {
      text: "“Your heart knows the way; run in that direction.”",
      author: "— Rumi",
    },
    {
      text: "“Do not fear death so much; but rather, fear the unlived life.”",
      author: "— Bertolt Brecht",
    },
    {
      text: "“We accept the love we think we deserve, but learn to seek the one we truly need.”",
      author: "— Stephen Chbosky",
    },
    {
      text: "“Rise above the storm, and you will find the sunshine.”",
      author: "— Mario Fernández",
    },
    {
      text: "“Even the darkest night will end, and the sun will rise.”",
      author: "— Victor Hugo",
    },
    {
      text: "“Dream big, start small; but most of all, start.”",
      author: "— Simon Sinek",
    },
    {
      text: "“Kindness is a language which the deaf can hear and the blind can see.”",
      author: "— Mark Twain",
    },
    {
      text: "“Breathe. Let go. And remind yourself that this moment is the only one you know you have for sure.”",
      author: "— Oprah Winfrey",
    },
    {
      text: "“Raise your words, not voice; it is rain that grows flowers, not thunder.”",
      author: "— Rumi",
    },
    {
      text: "“The wound is the place where the Light enters you.”",
      author: "— Rumi",
    },
    {
      text: "“When the soul lies down in that grass, the world is too full to talk about.”",
      author: "— Rumi",
    },
    {
      text: "“I am in love with every age you are, for beauty grows with every breath.”",
      author: "— Hafez",
    },
    {
      text: "“Even after all this time, the Sun never says to the Earth, ‘You owe me.’”",
      author: "— Hafez",
    },
    {
      text: "“A garden is a delight to the eye, but friendship is a delight to the soul.”",
      author: "— Saadi",
    },
    {
      text: "“Have patience; all things are difficult before they become easy.”",
      author: "— Saadi",
    },
    {
      text: "“Be like a tree and let the dead leaves drop.”",
      author: "— Rumi",
    },
    {
      text: "“I said to the night: ‘If you are darkness,’ ‘be the womb that births my dawn.’”",
      author: "— Rumi",
    },
    {
      text: "“Drink wine, this life is but a fleeting tale, and we are but players upon its stage.”",
      author: "— Omar Khayyam",
    },
    {
      text: "“Be happy for this moment, this moment is your life.”",
      author: "— Omar Khayyam",
    },
    {
      text: "“He who has health, has hope; and he who has hope, has everything.”",
      author: "— Avicenna (Ibn Sina)",
    },
    {
      text: "“Knowledge without wisdom is like water in the sand.”",
      author: "— Al-Biruni",
    },
    {
      text: "“The universe is written in the language of mathematics, yet its music is heard by the heart.”",
      author: "— Al-Khwarizmi",
    },
    {
      text: "“If you want to shine like the sun, first burn like the sun.”",
      author: "— Ferdowsi",
    },
    {
      text: "“A good deed is never lost; he who sows courtesy reaps friendship.”",
      author: "— Saadi",
    },
    {
      text: "“Silence is the language of God; all else is poor translation.”",
      author: "— Rumi",
    },
    {
      text: "“Every breath is a chance to be reborn; choose wisely how you live it.”",
      author: "— Inspired by Rumi",
    },
    {
      text: "“When fortune sleeps, effort awakens it; and when effort sleeps, fortune fades.”",
      author: "— Ferdowsi",
    },
    {
      text: "“Ignorance is the night of the mind; but a night without moon and star.”",
      author: "— Avicenna",
    }
  ];

  let previousIndex = "";

  function newQuote() {
    let index = "";
    do {
      index = Math.floor(Math.random() * quote.length);
    } while (previousIndex == index);
    previousIndex = index;
    console.log(index);
    document.getElementById("quote").innerHTML = quote[index].text;
    document.getElementById("author").innerHTML = quote[index].author;
  }

const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: false }));

app.post("/", (req, res) => {
  const text = req.body.text;
  let response = "";

  if (text === "") {
    response = `CON 📚 STEM YAM PHONE
1. Maths Quiz
2. Learn Numbers`;
  }

  else if (text === "1") {
    response = `CON What is 8 ÷ 2?
1. 2
2. 4`;
  }

  else if (text === "1*2") {
    response = `END ✅ Correct!`;
  }

  else if (text === "1*1") {
    response = `END ❌ Wrong`;
  }

  else if (text === "2") {
    response = `END Numbers: 1 2 3 4 5`;
  }

  res.set("Content-Type", "text/plain");
  res.send(response);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT);

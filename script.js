async function getQueryAnswer() {
  try {
    const divRef = document.querySelector("#weather");
    const queryInputRef = document.querySelector("#query");
    const query = queryInputRef.value;

    const res = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
      {
        contents: [
          {
            parts: [
              {
                text: "you are a cricket analyst you will answer only question related to cricket for other query say i am sorry i cannot answer it :",
              },
              {
                text: query,
              },
            ],
          },
        ],
      },
      {
        headers: {
          "X-goog-api-key": "AIzaSyCTEhcFVS7-N9PE-ZqAjYZipt6PHb-E0N4",
          "Content-Type": " application/json",
        },
      }
    );
    document.getElementById("answer").innerText =
      res.data.candidates[0].content.parts[0].text;

    //console.log(res.data.candidates[0].content.parts[0].text);
  } catch (err) {
    alert("something went wrong Check your Connection");
  }
}

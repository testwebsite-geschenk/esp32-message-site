let storedText = "Noch keine Nachricht";

exports.handler = async (event) => {

  if (event.httpMethod === "GET") {
    return {
      statusCode: 200,
      headers: { "Content-Type": "text/plain" },
      body: storedText
    };
  }

  if (event.httpMethod === "POST") {
    storedText = event.body;

    return {
      statusCode: 200,
      body: "OK"
    };
  }

  return { statusCode: 405 };
};

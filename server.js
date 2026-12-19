/** Labb 3 - Startkod **/

/* ********************************************************* */
/* *** Uppsättning av variabler och hjälpfunktioner. *** */

/* Läs, men förändra inte nedanstående funktioner.
 * Uppgifter kan bero på dem och du behöver veta vad uppgifterna refererar till.
 * Ändra inget i koden förrän du ser texten "Uppsättning färdig" i kommentarerna.
 */

const PORT = process.env.PORT || 3000;

// Hjälpare för id-generering (använd den i Uppgift 3)
function nextId() {
  const n = tasks.length + 1;
  return String(n).padStart(3, "0");
}

//Fördefinierad array som simulerar lagring av uppgifter
const tasks = []; // ändra inte namnet på denna variabel

/* *** Uppsättning färdig *** */

/* ********************************************************* */
/* *** Labb 3 start *** */

/* **  Uppgift 0:
 * I terminalen, kör npm install för att installera allt som krävs för att utföra och testa labben.
 ** */

/* ** Uppgift 1:
 * Importera express-modulen, skapa och starta servern.
 * Servern ska köras på porten lagrad i den *befintliga* variabeln PORT
 * Konfigurera servern så att den kan ta emot data i JSON-format.
 * Skriv din kod här nedanför: ** */

/* Import the server module, create the server-object and save it in const server */
const express = require("express");
const server = express();

/* config the server to receive json */
server.use(express.json());

/* start the server on PORT */
server.listen(PORT, () => {
  console.log("The server is on http://localhost:${PORT}");
});

/* ** Uppgift 2:
 * Skapa endpointen GET /tasks.
 * Svaret ska bestå av hela tasks-arrayen, dvs. *alla* tasks.
 *
/* create the endpoint GET/task */
server.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

/* ** Uppgift 3:
 * Skapa endpointen POST /tasks. Den ska simulera att en ny uppgift (task) skapas,
 * genom att lägga till den i tasks-arrayen.
 * En task ska ha:
 *  - id: unikt, genereras med hjälpfunktionen nextId()
 *  - title: skickas av användaren, obligatorisk
 *  - dueDate: skickas av användaren
 *  - done: om uppgiften är klar eller inte (en nyskapad uppgift är inte klar)
 * Om indata är ofullständig (t.ex. title saknas) ska servern svara med en lämplig felkod.
 * Annars ska servern svara med den skapade uppgiften och en statuskod som visar att något har skapats.
 

/* read title and dueDate from request body */
server.post("/tasks", (req, res) => {
  const { title, dueDate } = req.body;

  /* make sure title is present, otherwise return error message*/
  if (!title) {
    return res.status(422).json({ error: "Title is mandatory" });
  }

  /* create new task-object with id, title, dueDate and done */
  const newTask = {
    id: nextId(),
    title: title,
    dueDate: dueDate,
    done: false,
  };

  /* add the object in tasks and a respons */
  tasks.push(newTask);
  res.status(201).json(newTask);
});

/* ** Uppgift 4:
 * Skapa en GET-endpoint för att hämta *en* task.
 * Id för önskad task ska tas emot som en url-parameter.
 * Servern ska svara med den task som hittas, eller med en lämplig felkod om ingen task med det id:t finns.
 *
 *
/* create a GET-endpoint to get a task */
/* read the id from URL */
server.get("/tasks/:id", (req, res) => {
  /* get the value from the URL*/
  const id = req.params.id;

  /* goes through the array to find the first element that maches the id*/
  const task = tasks.find((t) => t.id === id);

  /* if-statement with response if task isnt found*/
  if (!task) {
    return res.status(404).json({ error: "No task with that is" });
  }
  /* respond with message 200 if the task is found*/
  res.status(200).json(task);
});

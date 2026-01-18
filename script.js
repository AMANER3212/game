const API_URL = "https://script.google.com/macros/s/AKfycbxQpXdMIHthuvO1Wpn31uD3FZ8oygIs6MfliCoSigp0i2SakH9k5SnKoNlWYLkKpJFkkw/exec";

function handleMode() {
  const mode = document.getElementById("mode").value;

  ["p2","p3","p4"].forEach(id =>
    document.getElementById(id).classList.add("hide")
  );

  if (mode === "Duo") {
    document.getElementById("p2").classList.remove("hide");
  }

  if (mode === "Squad") {
    ["p2","p3","p4"].forEach(id =>
      document.getElementById(id).classList.remove("hide")
    );
  }
}

document.getElementById("regForm").addEventListener("submit", e => {
  e.preventDefault();

  const data = {
    name: name.value,
    slotCode: slotCode.value.toUpperCase(),
    game: game.value,
    mode: mode.value,
    p1: p1.value,
    p2: p2.value,
    p3: p3.value,
    p4: p4.value
  };

  fetch(API_URL, {
    method: "POST",
    mode: "no-cors",   // ✅ THIS FIXES CORS
    body: JSON.stringify(data)
  });

  msg.innerText = "✅ Submitted successfully!";
  document.getElementById("regForm").reset();
});


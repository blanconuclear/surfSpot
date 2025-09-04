//helper para enviar peticiones POST al backend y obtener la respuesta en formato JSON

export async function postRequest(url, data) {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded", // Tipo de datos que enviamos
      },
      body: new URLSearchParams(data), // Convierte el objeto "data" a formato key=value&key2=value2
      credentials: "include", // Necesario para mantener sesiones con cookies
    });

    // Convierte la respuesta del backend a objeto JavaScript
    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error:", error);
    return { success: false, error };
  }
}

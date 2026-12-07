// Login con la API: POST /auth/login con { email, password }.
// Responde { accessToken } (un JWT). Solo devuelve el token: el usuario se pide después a "/auth/me"
export async function login(email: string, password: string): Promise<string> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  // 400: el correo no tiene formato de correo (LoginDto). 401: no existe o la contraseña está mal
  if (response.status === 400 || response.status === 401) {
    throw new Error("Correo o contraseña incorrectos.");
  }
  // 429: la API solo deja 5 intentos de login por minuto
  if (response.status === 429) {
    throw new Error("Demasiados intentos. Espera un minuto y vuelve a probar.");
  }
  if (!response.ok) {
    throw new Error(`Error ${response.status}`);
  }

  const data: { accessToken: string } = await response.json();
  return data.accessToken;
}

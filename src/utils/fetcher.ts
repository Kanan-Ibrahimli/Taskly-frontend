export const fetcher = async (method: string, url: string, data?: any) => {
  const response = await fetch(`${import.meta.env.VITE_BASE_URL}/api/${url}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
    body: data ? JSON.stringify(data) : null,
  });
  const result = await response.json();
  return result;
};

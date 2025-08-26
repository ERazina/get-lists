export const BASEURL = "https://dummyjson.com";

export const fetchQuotes = async () => {
  const res = await fetch(`${BASEURL}/quotes?limit=3&skip=10`);
  const data = res.json();
  return data;
};

export const fetchTasks = async () => {
  const res = await fetch(`${BASEURL}/todos?limit=3&skip=10`);
  const data = res.json();
  return data;
};

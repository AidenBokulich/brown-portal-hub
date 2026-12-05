const searchBox = document.getElementById("search") as HTMLInputElement;
const links: NodeListOf<HTMLLIElement> = document.querySelectorAll("#links li");
const noResults = document.getElementById("no-results") as HTMLParagraphElement;

searchBox.addEventListener("input", () => { //what happens on every input
  const query: string = searchBox.value.toLowerCase();
  let visibleCount: number = 0; //"let" means that the it is modifiable and not constant like the others

  links.forEach((item: HTMLLIElement) => { //for each loop in JS
    const text: string = (item.textContent ?? "").toLowerCase(); //lowercase version of this link's text
    const matches: boolean = text.includes(query);
    item.hidden = !matches;
    if (matches) visibleCount++;
  });

  noResults.hidden = visibleCount > 0; //makes no results hidden only if there is a visual count for the matches
});

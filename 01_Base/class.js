// Завдання 1

/*
class PrintMachine{
    sizeText;
    colorText;
    fontText;

    constructor(sizeText, colorText, fontText){
        this.sizeText = sizeText;
        this.colorText = colorText;
        this.fontText = fontText;
    }
    print(text){
        document.write(`<p style='font-family: ${this.fontText}; color: ${this.colorText}; font-size: ${this.sizeText} '>${text}</p>`);
    }
}

let textPrint = new PrintMachine("24px", "Red", "Arial");
textPrint.print(`Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sit, doloremque reiciendis. 
    Quis quae expedita mollitia aliquam voluptatum et error, fugit in ullam laborum vel maxime soluta, 
    quaerat, atque autem dolore.`)
*/



// Завдання 2

/*
class News{
    title;
    text;
    tags;
    publDate;

    constructor(title, text, tags, publDate){
        this.title = title;
        this.text = text;
        this.tags = tags;
        this.publDate = new Date(`${publDate}`);
    }

    checkDate(){
        let diffDate = Math.floor((new Date() - this.publDate) / (1000 * 60 * 60 * 24));

        if (diffDate < 1)
            return("Today") 
        else if (diffDate < 7)
            return(`${diffDate} days ago`) 
        else if (diffDate >= 7)
            return(`${this.publDate.getDate()}.${this.publDate.getMonth() + 1}.${this.publDate.getFullYear()} `) 
    }
    print(){
        document.write(`<h2>${this.title}</h2> ${this.checkDate()} <p>${this.text}</p> <p>${(this.tags).join(" ")}</p>`);
    }
}

let textPrint = new News("What is Lorem Ipsum?", `Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sit, doloremque reiciendis. 
    Quis quae expedita mollitia aliquam voluptatum et error, fugit in ullam laborum vel maxime soluta, 
    quaerat, atque autem dolore.`, ["#lorem", "#ipsum", "#text"], '2026-12-25');
textPrint.print()
*/



// Завдання 3

/*
class News{
    title;
    text;
    tags;
    publDate;

    constructor(title, text, tags, publDate){
        this.title = title;
        this.text = text;
        this.tags = tags;
        this.publDate = new Date(`${publDate}`);
    }

    checkDate(){
        let diffDate = Math.floor((new Date() - this.publDate) / (1000 * 60 * 60 * 24));

        if (diffDate < 1)
            return("Today") 
        else if (diffDate < 7)
            return(`${diffDate} days ago`) 
        else if (diffDate >= 7)
            return(`${this.publDate.getDate()}.${this.publDate.getMonth() + 1}.${this.publDate.getFullYear()} `) 
    }
    print(){
        document.write(`<h2>${this.title}</h2> ${this.checkDate()} <p>${this.text}</p> <p>${(this.tags).join(" ")}</p>`);
    }
}

class NewsFeed{
    news;

    constructor(news){
        this.news = news;
    }

    get countNews(){
        return(this.news.length);
    }

    printNews(){
        for (let i = 0; i < this.news.length; i++) {
            this.news[i].print();
            document.write("<hr>");
        }
    }
    addNews(newNews){
        this.news.push(newNews)
    }
    deleteNews(delIndex){
        this.news.splice(delIndex, 1);
    }
    sortByDate(){
        this.news.sort((a, b)=>(b.publDate-a.publDate))
    }
    searchByTag(tag){
        let arrFindTag = []
        for (let i = 0; i < this.news.length; i++) {
            for (let j = 0; j < this.news[i].tags.length; j++) {
                if (this.news[i].tags[j] == tag)
                arrFindTag.push(this.news[i]);  
            }  
        }
        return arrFindTag;
    }
}

       
const news1 = new News(                // Ці об'єкти новин згенеровані через AI
    "Анонсовано нове покоління твердотільних акумуляторів",
    "Інженери представили прототип батареї, який заряджається до 80% за 12 хвилин і стабільніше працює на морозі.",
    ["#технології", "#електрокари", "#наука"],
    "2026-12-25"
);

const news2 = new News(
    "Орбітальний телескоп зафіксував нову екзопланету",
    "Астрономи виявили кам'янисту планету на відстані 40 світлових років із потенційно щільною атмосферою.",
    ["#космос", "#наука"],
    "2026-09-14"
);

const news3 = new News(
    "Вийшло велике оновлення двигуна для веббраузерів",
    "Розробники оптимізували рендеринг сторінок і зменшили споживання оперативної пам'яті на 15%.",
    ["#технології", "#іт", "#веб"],
    "2026-12-28"
);

const news4 = new News(
    "Світові продажі електромобілів оновили річний рекорд",
    "Частка електричних авто серед нових машин уперше перевищила третину ринку в кількох країнах світу.",
    ["#авто", "#електрокари", "#технології"],
    "2026-11-03"
);

let newsArr = new NewsFeed([news1, news2, news3]);
document.write(`Count of news = ${newsArr.countNews}`)

document.write(`<h1 style="color: red; font-size: 50px"> - All original news</h1>`)
newsArr.printNews()

document.write(`<h1 style="color: red; font-size: 50px"> - Added one news(4)</h1>`)
newsArr.addNews(news4)
newsArr.printNews()

document.write(`<h1 style="color: red; font-size: 50px"> - Deleted one news(2)</h1>`)
newsArr.deleteNews(1)
newsArr.printNews()

document.write(`<h1 style="color: red; font-size: 50px"> - Sorted news by date</h1>`)
newsArr.sortByDate()
newsArr.printNews()

document.write(`<h1 style="color: red; font-size: 50px"> - Find news by tag(#технології)</h1>`)
let newsArrFindTag = newsArr.searchByTag("#технології")
newsArrFindTag.forEach((news) => news.print())
*/
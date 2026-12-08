export const myname = "Jorge Adalberto Díaz Valdés"
export const actionFab = "FAB"

export var tabTeacher = {tabname: "teachers", 
                         tabname_temp: "teachers_temp", 
                         fieldname:{f1:"TEAC_ID", f2:"TEAC_NAME", f3:"TEAC_CATEGORY", f4:"TEAC_HIRED"},
                         records:[
                          {id:"60", name:"John Wood", cat:"XYZ", reg:"01/01/1905"},
                          {id:"88", name:"George Dan", cat:"", reg:""}]}

export const constDB = {
    title: "Database",
    hd1: "DB Fundamentals",
    hd2: "Design DB",
    hd3: "Management & Admin. DB",    
    hd1_sect1: "SQL",
    hd2_sect1: "ETL",
    topicagre: "Agreggation",
    topicdman: 'Data Manipulation',
    topicnqry: "Nested queries",
    topicarco: "Column arithmetic",
    topicjoin: "Joins",
    topicsets: "Sets",
    topic_etl: "Pentaho BI",
};  

export var arrobtree = [{otopic: {topic: constDB.topicagre, route: '', bckgd: true}},
                        {otopic: {topic: constDB.topicdman, route: 'dmani', bckgd: false}},
                        {otopic: {topic: constDB.topicnqry, route: 'nesq', bckgd: false}},
                        {otopic: {topic: constDB.topicarco, route: 'colari', bckgd: false}},
                        {otopic: {topic: constDB.topicjoin, route: 'join', bckgd: false}},
                        {otopic: {topic: constDB.topicsets, route: 'sets', bckgd: false}}]  
export var tree_etl = [{otopic: {topic: constDB.topic_etl, route: 'etl', bckgd: true}},]  
           
export var tipDb_Insert: string = "Advice: Get into the habit of always selecting the columns you want to assign values to, whether or not they are all the columns in the table.";  

export var p_insert2 = "Sometimes we are not interested in—or are unable to—assign values to \
                        each and every column, or we will do so in an order different from the \
                        one specified in the “CREATE TABLE” statement that defined the table. \
                        Specifying a list of columns before VALUES allows you to tell the system \
                        which columns will have values and what those values are.\
                        This list of columns must include columns with NOT NULL specification \
                        and no default value. Columns with NULL allowed or DEFAULT values are \
                        the ones that can be left out."

let kWDb = {
  insint: "INSERT INTO ", 
  dlt: "DELETE ", 
  udt: "UPDATE ",
  sel: "SELECT "
}

export var dbObj = {
  qhaving1: kWDb.sel+"teac_id , teac_name , COUNT ( * ) subjects FROM teachers JOIN conduct on ( teac_id = cond_id ) GROUP BY teac_id , teac_name having count ( * ) >= 2",
  q1: kWDb.insint + "tableName VALUES ( expressionList )",
  q4: kWDb.insint + "tableName [ ( columnList ) ] QUERY",
  q4_1: kWDb.insint + tabTeacher.tabname_temp+" ",
  s4_1: "_SELECT teac_id , teac_name _FROM teachers",
  h3: "Inserting more than one row",
  headerquery4: "Let's say we need to populate a temporary table ( "+tabTeacher.tabname_temp+" ) we created that has as fields (ID and name),\
                with the same data as our table "+tabTeacher.tabname+" has. The following query will do the job:",
  p_insert4: "It is possible to insert the result of a query instead of specifying the exact \
            list of values to be inserted. This allows us to insert multiple rows into a table \
            with a single operation, there will be as many rows inserted as the number of rows the "+kWDb.sel+"statement returns.",
  dlt: {
    p1: kWDb.dlt+"allows us to delete the rows in a table (relation). Rows are deleted from only one table at a time. \
            Nevertheless, the deletion may propagate to rows in other relations if Referential Triggered Actions are \
            specified in the referential integrity constraints of the DDL.",
    q1: kWDb.dlt+"_FROM tableName [ _WHERE condition ]"
  },
  upd: {
    p1: kWDb.udt+"allows us to modify the information contained in a relation.",
    q1: kWDb.udt+"tableName [tableAlias] SET { { field=expression | field=subquery} | fieldList=subquery} \
        _[ _WHERE condition ]"  
  }  

}

export const contProg = {
  title: "programming",
};  

export const contSws = {
    title: "Testing",    
    hd1: "Level", 
    hd2: "Tools",
    hd3: "ISTQB",
    hd1_sect1: "Acceptance criteria",
    hd2_sect1: "Automation",        
    topicNonF: "Non Functional",
    topicistq: "ISTQB",
    topicfunc: "Functional",
    topicsele: "Selenium",
    topicplwx: "Playwright",
  };

export var arrobtree_tsting = [
                              {otopic: {topic: contSws.topicfunc, route: '', bckgd: true}},
                              {otopic: {topic: contSws.topicNonF, route: 'nfun', bckgd: false}},]
                           // {otopic: {topic: contSws.topicistq, route: 'istqb', bckgd: false}}        

export var arrobtree_tools = [{otopic: {topic: contSws.topicsele, route: 'sele', bckgd: false}},
                              {otopic: {topic: contSws.topicplwx, route: 'plwt', bckgd: false}},] 


export const contSys = {
  title: "system admin",
}; 


// ============================================================ AUX FUNCTIONS ============================================================ //
function showFabButt(bt: HTMLElement) {
  bt.classList.remove("mdc-fab--exited")
}
function hideFabButt(bt: HTMLElement) {
  bt.classList.add("mdc-fab--exited")
}

export function  appearbutt() {  
  // A TypeScript error occurs when using "querySelector" solingly because the DOM method or Angular API you are 
// using returns a generic Element (which also includes SVG or XML elements), while 
// your function or variable specifically expects an HTMLElement.

  // If you must use document.querySelector() or nativeElement.querySelector(), 
// pass <HTMLElement> as a generic type parameter.
  const bt = document.querySelector<HTMLElement>("#fabbutt1");

  // If you are 100% certain the element is an HTML element (and not an <svg>), you can cast it directly.
  const el = document.querySelector('#titleh1') as HTMLElement;
          
        if(bt!=null){
          // This value is aprox 97 at start
          (el!=null && el.getBoundingClientRect().y<0)?showFabButt(bt):hideFabButt(bt)
        }    
    
  }

export function goTop() {    
    const bt = document.querySelector<HTMLElement>("#fabbutt1");
    if(bt!=null){
      hideFabButt(bt)     
    }
    const element = document.querySelector<HTMLElement>('#goUp');
    element?.scrollIntoView();    
}

export function  pointerMoveEv(){
  const bt = document.querySelector<HTMLElement>("#fabbutt1");
  const el1 = document.querySelector<HTMLElement>("#goUp"); 
    
    // layerY R:[0-2440]
    let yheight = 500;    

    if(el1!=null){
      el1.addEventListener("pointermove", (e) => { 
        e.preventDefault()
        let evheight=0;
        
        if(e.view!=null){
           var screenArea = e.view.outerWidth * e.view.outerHeight / 1000      
           //Depending on the device, how soon the FAB will show     
           if(screenArea>1900){
              yheight = 1000;              
            }
            else if(screenArea>900){              
              yheight = 700;
           }
        }

        if(bt!=null){
          (e.layerY>yheight)?showFabButt(bt):hideFabButt(bt)
        }
        // console.log("Pointer Move")
        // console.log("clientX")        
        // console.log(event.clientY)
        // this.arrmov.push(event.clientY)

        // console.log("layerX")        
        // console.log(e.layerY)
        // console.log("movementX")
        // console.log(event.movementX)
        // console.log(event.movementY)
        // console.log("offsetX")        
        // console.log(event.offsetY)
        // console.log("pageX")        
        // console.log(e.view?.outerWidth)
        // console.log(e.view?.outerHeight)
        // console.log("screenX")        
        // console.log(e.screenY)
        // console.log("x")
        // console.log(e.x)
        // console.log(e.y)
        
      })
    }
  }

  export function addEvents() {
    // mat-card
    const elmnt = document.querySelector('#goUp'); 
    elmnt?.addEventListener('wheel', appearbutt)
    
    // FAB
    const elFabbut = document.querySelector('#fabbutt1'); 
    elFabbut?.addEventListener('click', goTop)
  }
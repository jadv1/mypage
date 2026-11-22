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

export var p_insert2 = 'Sometimes we are not interested in—or are unable to—assign values to \
                        each and every column, or we will do so in an order different from the \
                        one specified in the “CREATE TABLE” statement that defined the table. \
                        Specifying a list of columns before VALUES allows you to tell the system \
                        which columns will have values and what those values are.\
                        This list of columns must include columns with NOT NULL specification \
                        and no default value. Columns with NULL allowed or DEFAULT values are \
                        the ones that can be left out.'
export var dbObj = {
  qhaving1: "SELECT teac_id , teac_name , COUNT ( * ) subjects FROM teachers JOIN conduct on ( teac_id = cond_id ) GROUP BY teac_id , teac_name having count ( * ) >= 2",
  q1: "INSERT INTO tableName VALUES ( expressionList )",
  q4: "INSERT INTO tableName [ ( columnList ) ] QUERY",
  q4_1: "INSERT INTO "+tabTeacher.tabname_temp+" ",
  s4_1: "_SELECT teac_id , teac_name _FROM teachers",
  h3: "Inserting more than one row",
  headerquery4: "Let's say we need to populate a temporary table ( "+tabTeacher.tabname_temp+" ) we created that has as fields (ID and name),\
                with the same data as our table "+tabTeacher.tabname+" has. The following query will do the job:",
  p_insert4: "It is possible to insert the result of a query instead of specifying the exact \
            list of values to be inserted. This allows us to insert multiple rows into a table \
            with a single operation, there will be as many rows inserted as the number of rows the \
            SELECT statement returns."}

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
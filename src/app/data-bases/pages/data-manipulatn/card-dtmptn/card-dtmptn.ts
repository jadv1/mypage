import { Component, OnInit } from '@angular/core';
import { MatCard, MatCardHeader, MatCardTitle, MatCardContent, MatCardSubtitle } from '@angular/material/card';
import { constDB, tabTeacher, pointerMoveEv as pointerMoveEvent, addEvents, Locator, FindElement, TxtMngment, tipDb_Insert, dbObj } from '../../../../contentsmenues';
import { AuxFunc } from '../../aux-func/aux-func';

@Component({
  imports: [MatCard, MatCardHeader, MatCardTitle, MatCardContent, AuxFunc, MatCardSubtitle],
  selector: 'app-card-dtmptn',
  styleUrl: './card-dtmptn.css',
  templateUrl: './card-dtmptn.html',
})

export class CardDtmptn implements OnInit{
  tm = (new (TxtMngment as any))
  fe = (new (FindElement as any))

  ngOnInit():void{    
    let elem_span1 = document.createElement('span'); 
    elem_span1.classList.add("mat-mdc-button-persistent-ripple", "mdc-fab__ripple")
    
    let elem_mtico = document.createElement('mat-icon'); 
    elem_mtico.classList.add("mat-icon", "material-icons");   
    elem_mtico.setAttribute("role","img");
    elem_mtico.textContent = "arrow_upward";
    let elem_span2 = document.createElement('span'); 
    elem_span2.className = "mdc-button__label";
    elem_span2.appendChild(elem_mtico);

    let elem_span3 = document.createElement('span'); 
    elem_span3.className = "mat-focus-indicator";

    let elem_span4 = document.createElement('span'); 
    elem_span4.className = "mat-mdc-button-touch-target";

    let elem_span5 = document.createElement('span'); 
    elem_span5.classList.add("mat-ripple", "mat-mdc-button-ripple")

    let elem_btn = document.createElement('button'); 
    elem_btn.id = "fabbutt1";
    elem_btn.classList.add("posfixed", "mdc-fab", "mdc-fab--exited")
    
    elem_btn.appendChild(elem_span1)
    elem_btn.appendChild(elem_span2)
    elem_btn.appendChild(elem_span3)
    elem_btn.appendChild(elem_span4)
    elem_btn.appendChild(elem_span5)

    let elem_matcrd = document.querySelector('app-card-dtmptn'); 
    elem_matcrd?.appendChild(elem_btn);
  }

    ngAfterViewInit(): void {     
      pointerMoveEvent();
      addEvents(); 
      this.tm.formatParagraphWithBounds(Locator.dm_p1, "\"");
      this.tm.formatParagraphWithBounds(Locator.dm_p, "\"");
      this.tm.formatParagraphWithBounds(Locator.dm_p, "_i_");      
    }

  titleh1 = constDB.topicdman
  Id2 = tabTeacher.records[1].id
  name2 = tabTeacher.records[1].name
  reg1 = ("ID: "+tabTeacher.records[0].id+"| Name: "+tabTeacher.records[0].name+"| Category: "+tabTeacher.records[0].cat+"| Register Date: "+tabTeacher.records[0].reg).split("|")    
  reg2 = ("ID: "+this.Id2+"| Name: "+this.name2).split("|")    

  
  // ====================================================== MESSAGES ====================================================== //
  tipDb_Insert = tipDb_Insert
  msgaggre: string = "In order to modify the database, we can use 3 commands \"INSERT\", \"DELETE\", and \"UPDATE\"";     
  q1 = dbObj.q1
  q2 = "INSERT INTO "+tabTeacher.tabname+" VALUES ( "+getExpressionList(this.reg1)+" )"             
  q3 = "INSERT INTO "+tabTeacher.tabname+" ("+tabTeacher.fieldname.f1+", "+tabTeacher.fieldname.f2+") VALUES ( "+getExpressionList(this.reg2)+" )"
  q4 = dbObj.q4
  q4_1 = dbObj.q4_1+dbObj.s4_1
  // ====================================================== END MESSAGES ====================================================== //

  q2_insert: string[] = this.q2.split(" ");
  q3_insert: string[] = this.q3.split(" ");
  q4_insert: string[] = this.q4.split(" ");
  q4_1_insert: string[] = this.q4_1.split(" ");
  
  headerqries = [
    {p:undefined, headerquery: 'Register a new teacher with the following information:', arr: this.q2_insert, reg: this.reg1},
    {p:constDB.p.ins_p2, headerquery: 'Register a teacher with ID number '+this.Id2+' and the name '+this.name2, arr: this.q3_insert, reg: this.reg2},
    {p:constDB.p.ins_p3, headerquery: dbObj.headerquery4, arr: this.q4_1_insert, reg: this.reg2}
  ]

  arrSessions = [{desc: "Insert", 
                  p1: constDB.p.ins_p1,
                  q1: this.q1.split(" "),
                  subdesc: dbObj.h3, arrObjQueries: this.headerqries},
                 {desc: "Delete", 
                  p1: constDB.p.dlt.p1,
                  q1: dbObj.dlt.q1.split(" "),
                  p2 : constDB.p.dlt.p2,
                  p3 : constDB.p.dlt.p3,
                  p4 : constDB.p.dlt.p4,
                  qries: {
                    q1: dbObj.dlt.q1.split(" "), 
                    q2: dbObj.dlt.q2.split(" "), 
                    q3: dbObj.dlt.q3.split(" ")}
                },
                 {desc: "Update", 
                  p1 : constDB.p.upd.p1,
                  q1: dbObj.upd.q1.split(" "),}];
}
function getExpressionList(reg1: any) {
  let explist="'"
  for (let i = 0; i < reg1.length; i++) {
    if(i<reg1.length-1)
      explist = explist + reg1[i].split(": ")[1]+"', '"
    else{
      let strtmp = "";
       (reg1[i].split(": ")[1]).split("/").forEach((element: string) => {        
        // console.log(reg1[i].split(": ")[1].includes("/") )
        // let strtmp2: string = (reg1[i].split(": ")[1])        
        // console.log(strtmp2.includes("/"))

        strtmp = (reg1[i].split(": ")[1].includes("/")?(Number(element)):element)+"-"+strtmp
        
      });
      strtmp = strtmp.substring(0, strtmp.length-1)
      explist = explist + strtmp+"', '"
    }
  }
  return explist = explist.substring(0, explist.length-3);
}


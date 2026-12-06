import { Component } from '@angular/core';
import { MatCard, MatCardHeader, MatCardTitle, MatCardContent, MatCardSubtitle } from '@angular/material/card';
import { constDB, tabTeacher, tipDb_Insert, p_insert2, dbObj } from '../../../../contentsmenues';
import { AuxFunc } from '../../aux-func/aux-func';

@Component({
  imports: [MatCard, MatCardHeader, MatCardTitle, MatCardContent, AuxFunc],
  selector: 'app-card-dtmptn',
  styleUrl: './card-dtmptn.css',
  templateUrl: './card-dtmptn.html',
})
export class CardDtmptn {
  titleh1 = constDB.topicdman
  Id2 = tabTeacher.records[1].id
  name2 = tabTeacher.records[1].name
  reg1 = ("ID: "+tabTeacher.records[0].id+"| Name: "+tabTeacher.records[0].name+"| Category: "+tabTeacher.records[0].cat+"| Register Date: "+tabTeacher.records[0].reg).split("|")    
  reg2 = ("ID: "+this.Id2+"| Name: "+this.name2).split("|")    

  
  // ====================================================== MESSAGES ====================================================== //
  tipDb_Insert = tipDb_Insert
  msgaggre: string = "In order to modify the database, we can use 3 commands INSERT, DELETE, and UPDATE"; 
  p_insert2 = p_insert2
  p_insert4 = dbObj.p_insert4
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
    {p:this.p_insert2, headerquery: 'Register a teacher with ID number '+this.Id2+' and the name '+this.name2, arr: this.q3_insert, reg: this.reg2},
    {p:this.p_insert4, headerquery: dbObj.headerquery4, arr: this.q4_1_insert, reg: this.reg2}
  ]

  arrSessions = [{desc: "Insert", 
                  p_insert1 : "To enter new data into a database, we'll use the SQL INSERT command.\
                              The minimal expression comprises two clauses: INTO and VALUES.",
                  q1_insert: this.q1.split(" "),
                  subdesc: dbObj.h3, arrObjQueries: this.headerqries},
                 {desc: "Delete", 
                  p_insert1 : dbObj.dlt.p1,
                  q1_insert: dbObj.dlt.q1.split(" "),
                },
                 {desc: "Update", 
                  p_insert1 : dbObj.upd.p1,
                  q1_insert: dbObj.upd.q1.split(" "),}];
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


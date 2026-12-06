import { Routes } from '@angular/router';
import { PageAggregation } from './data-bases/pages/page-aggregation/page-aggregation'
import { PageJoins } from './data-bases/pages/page-joins/page-joins';
import { PageDbRelationship } from './data-bases/pages/page-db-relationship/page-db-relationship';
import { PageSubqueries } from './data-bases/pages/page-subqueries/page-subqueries';
import { PageColsArithmetics } from './data-bases/pages/page-cols-arithmetics/page-cols-arithmetics';
import { PageSets } from './data-bases/pages/page-sets/page-sets';
import { DataBases } from './data-bases/data-bases';
import { Programming } from './programming/programming';
import { SwPt } from './sw-pt/sw-pt';
import { System } from './system/system';
import { FuctionalTesting } from './sw-pt/pages/fuctional-testing/fuctional-testing';
import { NonFuctionalTesting } from './sw-pt/pages/non-fuctional-testing/non-fuctional-testing';
import { Playwright } from './sw-pt/pages/playwright/playwright';
import { Selenium } from './sw-pt/pages/selenium/selenium';
import { PageEtl } from './data-bases/pages/page-etl/page-etl';
import { DataManipulatn } from './data-bases/pages/data-manipulatn/data-manipulatn';

export const routes: Routes = [    
    {
        path:'', 
        component: DataBases, 
        outlet: '',
        children: [
            {path:'', component: PageAggregation},
            {path:'join', component: PageJoins},
            {path:'nesq', component: PageSubqueries},
            {path:'colari', component: PageColsArithmetics},
            {path:'sets', component: PageSets},
            {path:'dmani', component: DataManipulatn},
            {path:'etl', component: PageEtl},
        ]
    },
    {
        path:'', 
        component: Programming, 
        outlet: 'r-programming'
    },
    {
        path:'', 
        component: SwPt, 
        outlet: 'r-swpt',
        children: [
            {path:'', component: FuctionalTesting},
            {path:'nfun', component: NonFuctionalTesting},
            {path:'plwt', component: Playwright},
            {path:'sele', component: Selenium},
        ]
    },
    {
        path:'', 
        component: System, 
        outlet: 'r-system'
    }
];

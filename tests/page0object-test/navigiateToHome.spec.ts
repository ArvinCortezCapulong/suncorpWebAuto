
import {test,expect} from '@playwright/test'
import HomePage from '../../src/page-objects/navigateToHomepage';

test.describe('DAN Home Page', () => { 

    test.beforeEach('nav Home', async ({page}) =>{
        const home = new HomePage( page)
        await  home.navigateToHome();
    });

    test('Navigate to Home Page ', async ({page}) => { 
        await expect(page).toHaveURL('https://www.suncorp.co.nz/');
       
    })
})

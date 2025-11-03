
import {chromium, expect, test} from "@playwright/test" 
import { Home_pg } from "../Pages/Home_pg"
import dotenv from 'dotenv';
dotenv.config();

test.describe("multipledatas",()=>{
const data1= require("../Test_data/All_data.json")
const username = process.env.USERNAME;
const password = process.env.PASSWORD;
test("single_test_data",async({page})=>{
  const home=new Home_pg(page)
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
  await page.locator("#username").fill(username) 
  await page.locator("#password").fill(password)
  await page.locator("#signInBtn").click() 
  await home.selecting_phone("Nokia Edge") 
  })

for (const [i, {username,password}] of data1.multipledata.entries()){  
test(`multiple_test_data ${username}${i}`,async()=>{  
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/")  
  await page.locator("#username").fill(username) 
  await page.locator("#password").fill(password)
  await page.locator("#signInBtn").click()  
  await page.waitForTimeout(3000)
  const url = page.url()
  await expect(url).toContain("shop")



})
}})

test.only('shadow dom example', async ({ page }) => {
  
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
  await page.pause();
  const text=await page.locator('//div[@class="right-align"]//table//tr//td[1]').allTextContents()
  // console.log(text);
  for (let i=0; i<text.length; i++){
    if(text[i]==="Dwayne"){
      const  position=await page.locator(`//div[@class="right-align"]//table//tr[${i}]//td[2]`).textContent()
      console.log(position);
      await page.hover('//*[@id="mousehover"]')
      await page.click("text=Top")
    }      
  }

});



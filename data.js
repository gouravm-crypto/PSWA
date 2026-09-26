const TEAM_META = {"team": "Post Sale - Whatsapp", "month": "September 2026", "params": ["ss", "etq", "prob", "sol", "fu", "tag"]};
const AGENTS = {
 "karung": {
  "name": "Karun_G",
  "initials": "KG",
  "color": "#0d9488",
  "cq": 90,
  "audits": 25,
  "ncf": 0,
  "totalErrors": 22,
  "params": {
   "ss": 7,
   "etq": 5,
   "prob": 5,
   "sol": 4,
   "fu": 0,
   "tag": 1
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missing positive/ownership phrases flagged in 5 of 25 audits, for example on the Order Cancellation case (14 Sep). Use ownership phrases such as \"I will personally check this for you\" or \"Let me make sure this gets resolved\" instead of neutral or negative wording."
   },
   {
    "cat": "etq",
    "label": "Etiquette",
    "text": "Long hold / delayed chat response flagged in 4 of 25 audits, for example on the GWD (Gold Weight Difference) Refund case (10 Sep). Keep holds under 45 seconds and chat responses prompt. If you need longer, come back and update the customer."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Lack of ownership on resolution flagged in 2 of 25 audits, for example on the Lifetime Exchange (LTE) Request case (21 Sep). Own the resolution end to end: raise the right request, set a clear timeline and make sure the customer knows exactly what happens next."
   }
  ],
  "cases": [
   {
    "query": "General Policy Query",
    "score": 80,
    "ncf": false,
    "date": "31 Aug",
    "comment": "Cx has not redeemed the POP and the same ha sbeen converted to DG ad the 10 th month contribution. (1 month contribution) has not credited and Cx has received the lower amount that she has paid.Cx needs the caluculations for the same ad JC informed the details nbut Cx was irate and not fine with the details shared. JC was suppos eto share the details more clearly like in tabular coloum so that will be a easy mode of understanding to the Cx."
   },
   {
    "query": "Shaya Wrong product recieved",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx said that she has received an defective product and the same is yet to be marked delivered and Cx wish to return the product. JC checked and informed that he has raised the ticket for mark the product delivered and once its done Cx can sent the product to MBM FC since the return pick up facility is not available in the Cx PINCODE. Retention tried but Cx needs MB only."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx wish to return the product and the JC was checking the reason for the return and Cx was not active on chat and the same was closed. Cx maked the chat as \" DISLIKE\"."
   },
   {
    "query": "General Policy Query",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx has purchased DG and the same is not reflecting in APP Cx was irate and needs to know the details and Chat was assisgned and JC checked the details like where the purchase was done from and source etc and mobile no for the transaction done etc, no response from Cx and marked dislike,."
   },
   {
    "query": "Digi Gold Sell-back (Withdrawal)",
    "score": 100,
    "ncf": false,
    "date": "05 Sep",
    "comment": "Cx has opteed for DG & POP and Cx has query on the payment done and order placed. JC checked and informed that since POP was not used for purchase the same has bene converted to DG and Cx can check the details and cX was not clear on the details what is he asking for then chat was inactive.. BOD."
   },
   {
    "query": "Shaya Product Quality Issue",
    "score": 100,
    "ncf": false,
    "date": "07 Sep",
    "comment": "Cx needs to repair the SHAYA product but since the me is not started JC informed and requested to the Cx to come back to us post October and Cx was irate."
   },
   {
    "query": "Repair Status / Logistics",
    "score": 88,
    "ncf": false,
    "date": "10 Sep",
    "comment": "Cx had given a product for repair within 1 month of the purchase. Cx was not happy with the quality so wnated the refund of it so Jc suggested for the LTB. Could have used better phrases else that chat was well handled"
   },
   {
    "query": "Refund Status / Delay",
    "score": 94,
    "ncf": false,
    "date": "10 Sep",
    "comment": "Retention Cx contacted us to know the status of her refund against a order which was been returned to us Jc had a check tried to retain the cx however as she wanted to proceed with the refund needful was done Avoid delayed response"
   },
   {
    "query": "GWD (Gold Weight Difference) Refund",
    "score": 81,
    "ncf": false,
    "date": "10 Sep",
    "comment": "Cx wanted to understand abt GWD. There was multiple delay in the chat, (GWD) incomplete info abt the money back policy."
   },
   {
    "query": "Delivery related",
    "score": 81,
    "ncf": false,
    "date": "11 Sep",
    "comment": "cx edd was missed cx wanted the delivery sooner. JC adressed the issue however need to be more polished avoid oneliners, give complete & polished answers. avoid multiple delayed responses this will add up to cx emotions."
   },
   {
    "query": "Order Tracking / Status",
    "score": 95,
    "ncf": false,
    "date": "11 Sep",
    "comment": "Cx had a concern in regards with the delivery of her order and so contacted us. JC had a check over the details and explained the reason behind it and as cx required early delivery raised a ticket for it. Missed to give the closing statement/msg."
   },
   {
    "query": "Order Tracking / Status",
    "score": 90,
    "ncf": false,
    "date": "14 Sep",
    "comment": "Cx contacted us in regards with the delay in the delivery of her order. Jc had a check and provided the status of it however incorrect info provided that product was in Mumbai were as teh transit of it was already started Ticket to prioterise the delivery was raised. BOD - Delayed response"
   },
   {
    "query": "Order Tracking / Status",
    "score": 95,
    "ncf": false,
    "date": "14 Sep",
    "comment": "Cx contacted us in regards with the delivery of her order which was on the same day. Jc had a check and as required raised a ticket for it. Avoid delayed response, Could have shared the actual status of the product to the cx"
   },
   {
    "query": "Order Cancellation",
    "score": 75,
    "ncf": false,
    "date": "14 Sep",
    "comment": "Cx contacted us to have her order cancelled. Jc had a check probed to try arranging the delivery at the earliest however could have also probed if she could visit any nearby store to check for another design instead of informing to try arranging teh delivery asap as this cx needed the delivery for an occasion on the same day. Better phrasing - Sorry to say product is estimated to dispatch, No need to worry sure"
   },
   {
    "query": "Refund Status / Delay",
    "score": 94,
    "ncf": false,
    "date": "14 Sep",
    "comment": "Cx contacted us in regards with a product which was returned by her to us under 15 days money back. JC had a check and informed the further update on it along with the refund timeline. Disposition to be under refund - 15 days"
   },
   {
    "query": "Points / Loyalty Redemption (Xclusive / Encircle)",
    "score": 100,
    "ncf": false,
    "date": "14 Sep",
    "comment": "Cx contacted us to know about Xclusive points Jc had a check over the details and provided the relevant info however additional info about the tier based Xclusive points validity could have been provided"
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx Order has not been picked up from the long time its almost an month and Cx is irate and informed that the pic up will be done asap and JC tried for the Retention but Cx needs refund only. Need more ownership statement on chat."
   },
   {
    "query": "General Policy Query",
    "score": 100,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx wants to know the discontinuation of the TC and JC informed the details the same can been cant been done and over all the Cx agreed to continue."
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "18 Sep",
    "comment": "Order delivery status # MFF068B0 and the JC informed that the Order will be delivered asap and will make sure the delivery soon. Cx was insisting the Order to be delivered on the same day and JC informed that he will raise the issue with the Logistics and will make sure the deivery will be attempted soon. Order was delivered on next day. It will be better if the JC use more positive phrases on call."
   },
   {
    "query": "Lifetime Exchange (LTE) Request",
    "score": 50,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Customer had a concern regarding the making charges being applied on a replacement order as a coupon, the system detected a coupon and deducted it from LTE value. Karun could have notified the customer that the same will not be considered during LTE and LTB, the app automatically detects a coupon and debits it however since an exceptional replacement was taken for the customer, we will provide her with a revised value whenever she feels to exchange/return in future. A simple clear message would have resolved the customer's expereince. Internal note was seen stating \"checked with faisal, iRate customer, chat closed\" however instead of this a simple clear message could have made the customer rate Satisfied instead of neutral."
   },
   {
    "query": "Product Broken / Damaged",
    "score": 75,
    "ncf": false,
    "date": "21 Sep",
    "comment": "When the customer is extremly iRate do not try to pitch sales and other alternatives. Adhere to the customers needs, empathise better. Will discuss during feedback on how we should structure the replies better"
   },
   {
    "query": "Store Complaint",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Cx needs an call back from the store team and Cx raised an issue that no one is responding to his calls. JC infomed the CX that there are two stores name in Omaxe and Cx needs to confirm the store details but due to no response the chat was closed by the JC. Cx has maked satisfied in the chat."
   },
   {
    "query": "15-Day Exchange",
    "score": 100,
    "ncf": false,
    "date": "22 Sep",
    "comment": "Revised audit (NCF removed) as the order was placed using LTE, it was eligible for 15 DE."
   },
   {
    "query": "Shaya Product Quality Issue",
    "score": 88,
    "ncf": false,
    "date": "22 Sep",
    "comment": "Due to quality issue in SHAYA product the same was not able to dispatch and need to place a New order and dispatch JC informed the details but the Cx was nt active on chat and the same was closed. Cx was asking for the refund of the amount that he has paid and JC was checking on placing an New order with some other design. Need valid check on the question that the Cx is asking for. BOD."
   },
   {
    "query": "Repair Request",
    "score": 88,
    "ncf": false,
    "date": "22 Sep",
    "comment": "Cx has gven two products for repair and for one of the repair Cx is not fine with the charges and she hasnot provided with the approval, JC informed that the repair will be completed and will be dispatched and delivered soon. JC needs to check the details and inform the Cx accordingly. Already the KF has been closed and product will be sent back as it is with out repair and repair charges for Rs. 840 / - repair will be done and will be delivered to the store. JC needs to check the detals clearly and infor the Cx, BOD."
   }
  ],
  "paramCaseMap": {
   "ss": [
    6,
    9,
    13,
    16,
    18,
    19,
    20
   ],
   "etq": [
    7,
    8,
    9,
    10,
    12
   ],
   "prob": [
    0,
    13,
    19,
    23,
    24
   ],
   "sol": [
    0,
    8,
    11,
    19
   ],
   "fu": [],
   "tag": [
    14
   ]
  }
 },
 "shruthiparmard": {
  "name": "Shruthiparmar_D",
  "initials": "SD",
  "color": "#7c3aed",
  "cq": 89,
  "audits": 28,
  "ncf": 0,
  "totalErrors": 25,
  "params": {
   "ss": 7,
   "etq": 0,
   "prob": 5,
   "sol": 7,
   "fu": 1,
   "tag": 5
  },
  "aois": [
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Lack of ownership on resolution flagged in 6 of 28 audits, for example on the Order Cancellation case (03 Sep). Own the resolution end to end: raise the right request, set a clear timeline and make sure the customer knows exactly what happens next."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 5 of 28 audits, for example on the General Policy Query case (18 Sep). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology in the first response changes the tone of the whole interaction."
   },
   {
    "cat": "tag",
    "label": "Tagging",
    "text": "Incorrect disposition flagged in 5 of 28 audits, for example on the Tresure chest / POP case (31 Aug). Select the disposition that matches the actual query. Accurate tagging drives reporting and follow-ups."
   }
  ],
  "cases": [
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "27 Aug",
    "comment": "Cx wish to have the product return # AE2E32CB in 15 days MB and the time frame has passed and JC suggested for exchange Cx needs refund only, CE has raised twice but rejected due to wrong catagory raised and JC reraised and seeked 24 hrs of time with the Cx for the update. BOD."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "31 Aug",
    "comment": "CX has placed an Order and the same was excepted to be delivered on 26th Aug and the same was delayed for 3 days and Cx is irate on the same and the Cx is an Imeperial Cx too and needs an email on the reason for the delay in delivery of the Order and from store too. Cx has dropped an email also for the same and JC from Email team has informed that we can arrange an gift for the Cx."
   },
   {
    "query": "Tresure chest / POP",
    "score": 81,
    "ncf": false,
    "date": "31 Aug",
    "comment": "Cx contactes us to know what is the policy for the TC scheme if the amount isn't redeemed during the redeeemption period Jc had replied via a Canned response but always need to modify the cannced response as per Cx query need to be done Incorrect disposition"
   },
   {
    "query": "Refund Status / Delay",
    "score": 81,
    "ncf": false,
    "date": "31 Aug",
    "comment": "Cx had a order marked as RTO and contacted us to know the status of her refund. JC missed to apologise however informed the timeline of it. Avoid using the phrase *I believe you're referring to order* when cx has confirmed the order ID, As this order was cancelled need to use more clear phrase mentioning that as the order is cancelled Disposition is to be under refund"
   },
   {
    "query": "Order Cancellation",
    "score": 75,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx wants to cancel the SKU - Over The Moon Studs in Gold Plated 925 Silver since the same ha sbeen shipped cancellation cant been done and JC informed the same to the Cx but missed to check the reason for the Cancellation and informed to reject the delivery or 15 days MB pitched, need retention effort on chat."
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx was facing the issue in making the Payment and needs to cancel the Order and place a New Order, Order was cancelled and New Order was placed."
   },
   {
    "query": "Shaya Product Quality Issue",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx wish to return the SHAYA products the she has purchased and informed that the Quality is bad and over pricing, JC informed the details and pitched for the 15 days exchange but Cx needs MB only. Pickm up confirmed and schduled."
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx is irate due to delay in delivery and JC checked and informed that the same is excepted to be delivered on 02nd Sep and due tyo no no response the chat was closed. Cx is irate and dropped an email for compensation. Need more more empathy and apology on chat since the same is delayed more than 2-3 weeks."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "05 Sep",
    "comment": "Cx wants to return the product in MB and JC tried to Retain the Cx in 15 days exchange but Cx was nit satisfied and wish to return only."
   },
   {
    "query": "General Policy Query",
    "score": 88,
    "ncf": false,
    "date": "09 Sep",
    "comment": "Cx has done the Psyment for TC and claims that the same is not getting reflected in the CL App. JC checked and confirmed that the same is getting reflected. Need to owe an pology and inform the Cx the TAT for the same in fusturn cases."
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "09 Sep",
    "comment": "cx order delivery date was rescheduled, cx was irate as he had to gift his wife. could have checked with the logestic team once insted of just raising ticket. this could have stopped repet cx. also state to cx as we have escalated the issue insted of saying ticket."
   },
   {
    "query": "Order Tracking / Status",
    "score": 81,
    "ncf": false,
    "date": "11 Sep",
    "comment": "Cx had a order placed for whic the delivery date was revised and so cx contacted us to either deliver as shown earlier else cancel it. Jc did the necessary probing by informing the requirement of ID proof. Better phrasing - Umang, firstly will need the ID,I believe you're referring to order H0208331, The need of ID proof could have been explained Disposition to be under -Order payment / confirmation"
   },
   {
    "query": "Digi Gold",
    "score": 88,
    "ncf": false,
    "date": "14 Sep",
    "comment": "Cx made a purchase of Digi gold via phone pay and contacted us in regards with it. Jc had a check did the probing However probing to redeem it on making a jewellery purchase could also been done. Else the chat was well handled"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx needs the delivery of the Order asap and the same was delayed and jC checked and informed the reason for the delay happened and informed that the Order delivery will be done asap. Order was delivered on the next day."
   },
   {
    "query": "General Policy Query",
    "score": 100,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx wants to cancel the POP and JC informed that teh same cant been cancelled and as per policy the same can been used fpr redeemption for jewelry purchase if not the same will be converted to DG and Cx can sell later."
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "15 Sep",
    "comment": "cx refund was getting delayed so she was irate JC helped the cx with the refund info however cx was reching out multiple time for the refund"
   },
   {
    "query": "Order Cancellation",
    "score": 94,
    "ncf": false,
    "date": "16 Sep",
    "comment": "Cx was looking for the update on the refund status of her order which she requested for cancellation Jc had a check informed on the status as well as required raised the request via oneview Timely apology, Incorrect Dispostions selected"
   },
   {
    "query": "General Policy Query",
    "score": 100,
    "ncf": false,
    "date": "16 Sep",
    "comment": "Cx had a conern in regards with a amount paid to us and contacted us to get that back However Jc did the necessary probing however as cx was inactive chat was closed Better phrasing - *Ma'am, please confirm what 300 you are referring to*)"
   },
   {
    "query": "Refund Status / Delay",
    "score": 88,
    "ncf": false,
    "date": "16 Sep",
    "comment": "Cx had a concern in regards with the refund against a order Jc did the necessary probing owever as the cx was inactive chat was closed Additional ownership in such cases can be taken"
   },
   {
    "query": "Refund Status / Delay",
    "score": 81,
    "ncf": false,
    "date": "16 Sep",
    "comment": "Cx contacted us in regards to know the refund status of her order. Jc had a check missed to refer mail and informed the generic update on the refund timeline Could have apologised, Incorrect Dispostions selected"
   },
   {
    "query": "General Policy Query",
    "score": 62,
    "ncf": false,
    "date": "18 Sep",
    "comment": "Cx was looking for the purchase of DG and Cx was having some questions and doubts to be cleared. JC informed the Cx how to purchase te DG, Cx marked Dislike. JC needs to ceck what is the CX asking for asnd needs to check and share the details accordingly."
   },
   {
    "query": "Tresure chest / POP",
    "score": 80,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good work, however if the customer speaks about savings plan, it genrally means treasure chest. Just share the policy link to customer and arrange a callback from sales team (hindi callback), since its whatsapp cx can refer to the link whenever they're back online."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good work!!"
   },
   {
    "query": "Order Tracking / Status",
    "score": 67,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Please emapthise and use better phrases on chats. When the customer said they're not able to check on app, we must empathise and ask the customer if they are logged in from the email - 8123668752@claccount.in) While sharing the PDF's too, we must use better phrases, shall discuss during our feedback sessions."
   },
   {
    "query": "Lifetime Exchange (LTE) Request",
    "score": 83,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Customer had a concern regarding the making charges being applied on a replacement order as a coupon, the system detected a coupon and deducted it from LTE value. Shruti could have notified the customer that the same will not be considered during LTE and LTB, the app automatically detects a coupon and debits it however since an exceptional replacement was taken for the customer, we will provide her with a revised value whenever she feels to exchange/return in future. A simple clear message would have resolved the customer's expereince."
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Avoid using incorrect statements like \"For Amorette Diamond Ring If you would like to transfer the amount to your source account, this is indeed possible. However, please note that the refund process may take 7-10 days. The amount will be credited to your CaratLane profile immediately, allowing you to make a new purchase with the same funds.\", when the customer's request was for a refund this message should not have been sent, if we wish had to try for retention a better message could be \"We understand your need for a refund, please note that the refund timelines are 7-10 working days ideally, however if you'd choose an exchange option the amount could be added to your profile for a smoother expereince within 24 working hours\"."
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Cx wish to have the product returned back since the product dont suit her and JC tried for Retention but Cx needs refund only."
   },
   {
    "query": "Digi Gold Sell-back (Withdrawal)",
    "score": 88,
    "ncf": false,
    "date": "22 Sep",
    "comment": "Cx was looking for the purchase of DG and Cx was having some questions and doubts to be cleared. JC informed the Cx how to purchase te DG, Cx shared dislike on chat, BOD."
   }
  ],
  "paramCaseMap": {
   "ss": [
    3,
    7,
    9,
    11,
    20,
    23,
    25
   ],
   "etq": [],
   "prob": [
    2,
    4,
    12,
    20,
    27
   ],
   "sol": [
    0,
    4,
    10,
    18,
    19,
    21,
    24
   ],
   "fu": [
    21
   ],
   "tag": [
    2,
    3,
    11,
    16,
    19
   ]
  }
 },
 "raihana": {
  "name": "Raihan_A",
  "initials": "RA",
  "color": "#2563eb",
  "cq": 88,
  "audits": 25,
  "ncf": 0,
  "totalErrors": 23,
  "params": {
   "ss": 9,
   "etq": 3,
   "prob": 8,
   "sol": 2,
   "fu": 1,
   "tag": 0
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 5 of 25 audits, for example on the Product Broken / Damaged case (01 Sep). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology in the first response changes the tone of the whole interaction."
   },
   {
    "cat": "prob",
    "label": "Probing",
    "text": "Irrelevant or insufficient probing flagged in 5 of 25 audits, for example on the Product Broken / Damaged case (01 Sep). Probe with purpose: ask the questions that confirm the order, the exact concern and what the customer expects before giving a resolution."
   },
   {
    "cat": "prob",
    "label": "Probing",
    "text": "Resolution probing not done flagged in 3 of 25 audits, for example on the Product Broken / Damaged case (01 Sep). Ask the probing questions needed to resolve the concern, not just to identify it."
   }
  ],
  "cases": [
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "27 Aug",
    "comment": "Good Retention chat but JC needs to inform the Cx that we can proceed with teh return for exchange in store also and New designs are avaialable. BOD."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "01 Sep",
    "comment": "Cx wish to return the product and teh pick up is not happeing. JC checked for the reason and tried Retention but Cx needs MB only. TAT informed and pick up has been approved."
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "01 Sep",
    "comment": "Due to tech issue the Payment didnt went through and the Order was cancelled, Chat was transfered to Pre sale and Cx placed an New order and the same was transfered to post sale again. JC checked and informed the TAT for the Order delivery. JC was suppose to check with the Cx that if any amount has been deboited from her accont for the last order post taht rhe refund details needs to be informed. Need valid probing."
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "01 Sep",
    "comment": "Cx contacted us to have her shaya order cancelled. Jc had a check over the details and did the necessary probing however as the cx was inactive chat was closed Also could have mentioned that as the product was ready to be collected may I know the reason to return it"
   },
   {
    "query": "Product Broken / Damaged",
    "score": 75,
    "ncf": false,
    "date": "01 Sep",
    "comment": "Cx had received a damage earring and contacted us as she wanted a replacement of it. Jc did the probing for the name of the product also could have probed for the images. Missed to apologise (Incorrect Dispostions selected, Irrelevant probing for the name of the product - BOD)"
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Over all good Retention chat, CX wish to have the product to return in 15 days MB and JC convereted the same to exchange and Store drop done for 15 days Exchange."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx has not received the delivery of the Order and needs the delivery asap and the delivery is getting delayed, Cx wish to have the Order delivered cancelled if the sme is not delivering asap. Alt no checked and SR raised. Order is OFD."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "05 Sep",
    "comment": "Good Retention tried in the chat but Cx will be visiting the store later for purchase ad now needs refund only."
   },
   {
    "query": "General Policy Query",
    "score": 88,
    "ncf": false,
    "date": "07 Sep",
    "comment": "Cx wants refund for the TC and JC informed the due to non redemption the same has been convereted to DG and details shared. Cx was not actiev on chat since JC closed the chat. Need apology and make the Cx understand the reason for the DG transfer done."
   },
   {
    "query": "Repair Request",
    "score": 100,
    "ncf": false,
    "date": "09 Sep",
    "comment": "CX wants to get the SHAYA product repaired and JC checked and informed that the same is on pause and once resumed the same will be initimated over the App. Cx agreed."
   },
   {
    "query": "Order Tracking / Status",
    "score": 69,
    "ncf": false,
    "date": "09 Sep",
    "comment": "Cx order was delayed She wanted update cx query was not adressed & there was delay in acknowledging the query after FRT. delayed response in the chat without informing the TAT to cx"
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "11 Sep",
    "comment": "Cx was looking for a exchange of her product and so contacted us. Jc had a check over the details tried to retain however as cx was inactive chat was closed. Could have avoided to pitch for IVR for such scenarios"
   },
   {
    "query": "Repair Request",
    "score": 75,
    "ncf": false,
    "date": "13 Sep",
    "comment": "Cx contacted us in regards with the product which was broken. Jc had a check and probed for the image. Along with the images need to ask how did the product broke Failed to check further assistance (I am so sorry to hear that ma'am this is not the service we aim to provide - Better phrasing)"
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "14 Sep",
    "comment": "Cx contacted us to revoke her cancellation request. JC had a check and revoked the cancellation request as required. Need to inform once revoked in how much while the update on the app with the revised delivery date would reflect. Could express happiness by mentioning - Happy to know that you wish to proceed wih the order"
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 75,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx has placed an Order # V756B6E6 in the month of May and its an SHAYA product the same is not delivered yet. Am email is going on for the same and JC has raised the ticket for the same but need to reply since an email going for Tarnished product. BOD."
   },
   {
    "query": "Repair Status / Logistics",
    "score": 70,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx needs the repair update and jC checked and shared the details and apprx TAT informed Cx was not happy with the update and need to use positive phrases on cal. Delay in response, BOD."
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "15 Sep",
    "comment": "cx was asking for refund of her order, JC directly pitched for exchange without proper promt without any info abt the MB query closed the chat hence cx gave dislike. need to provide more clear solution to cx."
   },
   {
    "query": "Order Tracking / Status",
    "score": 90,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx contacted us in regards with the delivery of a order which was OFD but delayed Jc had a check however probing in regards with if he had received any call from the FE could have been done, Later as the cx was inactive chat was closed Incorrect Dispostions selected - BOD"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx had placed a order were he required specific packing from Caratlane Jc had a check and as the same wasn't possible informed the same. Better pharsing - BOD"
   },
   {
    "query": "Return Initiation / Request",
    "score": 83,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx contacted us as she was looking to return her shaya products Jc had a check, tried to probe to retain however later as cx was inactive chat was closed Avoid using too complicated phrases - Please be rest assured you can go ahead with out exchange I suggest it very advantageous to you than moneyback It should always be crisp and clear"
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "18 Sep",
    "comment": "Cx has placed an Order and the same has been cancelled due to SYNC Issue and the Payment mode is used via TC and rest payment done via Online payment. Now the CX needs the Payment for the same and jC informed that the same has been raised and TAT informed for refund. JC needs to be a little more clear on chat and infor the Payment mode done and refund sources will be done from our end. Need a little empathy on chat and need valid probing on call."
   },
   {
    "query": "GWD (Gold Weight Difference) Refund",
    "score": 88,
    "ncf": false,
    "date": "18 Sep",
    "comment": "Cx was having issue with the GWD post repair and JC checked nd informed the details but Cx was not active on chat. Need more apology on chat since Cx was not getting update from IB team as informed by Cx."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good work!!"
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Will discuss this in feedback. (RTO)"
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Cx has requested for Order cancellation due to delay in delivery and JC has tried for retention but Cx needs refund only return raised and refund TAT informed."
   }
  ],
  "paramCaseMap": {
   "ss": [
    2,
    4,
    8,
    10,
    14,
    15,
    19,
    20,
    21
   ],
   "etq": [
    10,
    12,
    16
   ],
   "prob": [
    0,
    2,
    4,
    11,
    12,
    16,
    17,
    20
   ],
   "sol": [
    13,
    14
   ],
   "fu": [
    15
   ],
   "tag": []
  }
 },
 "madhud": {
  "name": "Madhu_D",
  "initials": "MD",
  "color": "#0891b2",
  "cq": 85,
  "audits": 25,
  "ncf": 0,
  "totalErrors": 27,
  "params": {
   "ss": 8,
   "etq": 4,
   "prob": 5,
   "sol": 6,
   "fu": 1,
   "tag": 3
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missing positive/ownership phrases flagged in 4 of 25 audits, for example on the Order Cancellation case (12 Sep). Use ownership phrases such as \"I will personally check this for you\" or \"Let me make sure this gets resolved\" instead of neutral or negative wording."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 3 of 25 audits, for example on the Order Tracking / Status case (15 Sep). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology in the first response changes the tone of the whole interaction."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Lack of ownership on resolution flagged in 3 of 25 audits, for example on the Order Cancellation case (12 Sep). Own the resolution end to end: raise the right request, set a clear timeline and make sure the customer knows exactly what happens next."
   }
  ],
  "cases": [
   {
    "query": "Tresure chest / POP",
    "score": 75,
    "ncf": false,
    "date": "31 Aug",
    "comment": "Cx contacted us in regards with the payment of the treasure chest payment. Jc had a check over the details and probed if she wants to to have the auto debit disabled. However could have also provided the additional information that how auto debit proceed when failed. Avoid grammatical mistaked and need better phrasing"
   },
   {
    "query": "Tresure chest / POP",
    "score": 94,
    "ncf": false,
    "date": "01 Sep",
    "comment": "Cx wanted to cancel all his TC plan and so contacted us. Jc had a check and informed that the same isn't possible and a cancced response of it was sent. However for this query the accurate disposition is POP Cancellation"
   },
   {
    "query": "General Policy Query",
    "score": 75,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx wish to cancel the POP and JC informed the details like the same cant been cancelled and all. JC missed to check that the Cx had tried making the Payment for the 2nd Month POP payment and teh same has been failed. Need probing and Ownership on call."
   },
   {
    "query": "General Policy Query",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx claims that she has placed 2 Orders on 26th Aug and received an ebill for the one of thr product and for the 2nd product received only Manual bill and needs the ebill for the same. JC checked and cheked for the Order no, email or the Ph no fo the Order since the same is not visibke in the CX profile. No response on chat and the same was closed."
   },
   {
    "query": "General Policy Query",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx wants the HUID no and hallmarking details for the Order which is pof 1.58 grms and we can provide the details for more than 2 Grms of products only as per GOVT rules. JC informed the details."
   },
   {
    "query": "Payment Reversal / General Refund",
    "score": 88,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Greeting Missed on chat, Cx has enrolled for an POP and where as she has done the last 3 months payment in one short as infor ed by the Cx that the same was informed by the store team. Cx wish to make the purchase instanly where as the DOP post redemption perriod starts on Nov and end in Feb 27 Cx was irate and needs refund for the excess amount paid and JC informed the same cant been done and aranged an call from Store team for the same."
   },
   {
    "query": "General Policy Query",
    "score": 75,
    "ncf": false,
    "date": "05 Sep",
    "comment": "Cx has enrolled for POP via PHONE PE and not able to make the Pyament, JC was suppose to check the detalils on prior and later CX said that she has enrolled from phone pe informed the Cx to check with PP CC. Need valid probing on chat. No apaology on call."
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 75,
    "ncf": false,
    "date": "07 Sep",
    "comment": "Cx has placed an Order and 1 SKU was delivered and other one due to QC or unavailability the same was cancelled and amount has been added in the Cx profile and Cx said that there are 2 no or count seen in the WS and JC informed the same might be an tech issue. JC needs to inform that like it might an tech issue asn might be an defective product and will inform the team to take the necessary actions and apologize for he error."
   },
   {
    "query": "Points / Loyalty Redemption (Xclusive / Encircle)",
    "score": 81,
    "ncf": false,
    "date": "09 Sep",
    "comment": "Cx has shared her Review on 2 Products that she has purchased and claims that she has niot received the Xclusive points for the same and its getting delayed from a long time JC checked and i nformed to the Cx that the same has been appoved and will be reflecting in her app. Cx confifmed the same haa been received. CHta opening greeting missed and need more apology and empahy on call."
   },
   {
    "query": "Tresure chest / POP",
    "score": 94,
    "ncf": false,
    "date": "09 Sep",
    "comment": "cx wanted to get CTC refund, JC informed that this would not be possible & helped with the information. As the info was shared by cx & chat was alred assigned late to agent could have provided the info all together avoiding delay in the ( info or solution )"
   },
   {
    "query": "Tresure chest / POP",
    "score": 94,
    "ncf": false,
    "date": "11 Sep",
    "comment": "cx was not in India while her CTC got metured. She wanted the full value to be added in her profile. which was politely denied by consultant. however there were multiple delayed responses more than 30 min which needs to be rectified"
   },
   {
    "query": "Order Cancellation",
    "score": 30,
    "ncf": false,
    "date": "12 Sep",
    "comment": "Cx contacted us in regards with the delivery of her order were she wanted the delivery at the earliest. Jc did the necessary probing however Delay in probing for the details that the delivery reflected as 10th Oct. No records of the refund raised refleted - BOD for NCF, need to use better phrase Avoid personal conversation via private note"
   },
   {
    "query": "Digi Gold",
    "score": 92,
    "ncf": false,
    "date": "14 Sep",
    "comment": "Cx contacted us in regards with the Digi gold concern and she wanted to have a word vis call. JC informed the cx to have the query shared via chat only. Incorrect Dispostions selected Additional ownership to arrange a CB could be done"
   },
   {
    "query": "Order Tracking / Status",
    "score": 90,
    "ncf": false,
    "date": "14 Sep",
    "comment": "Retention Cx was facing a delay in the delivery of her order and conatcted us to ensure the delivery is done as per her requirement else she wanted to have it cancelled Jc had a check tried to retain as well as suggested alternative option as required further actions were taken. Howener need to use more of better positive and ownership phrases"
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "15 Sep",
    "comment": "JC has checked with the Cx the reason for the return but no Retetion effort on chat d pick up for the product has been arranged."
   },
   {
    "query": "General Policy Query",
    "score": 100,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx wish to have the POP Cancelled and JC informed the details that POP can been ony used for the purchase and cancellation and refund cant been done and Cx was not responsive on chat.the same was closed."
   },
   {
    "query": "Order Tracking / Status",
    "score": 65,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx contacted us in regards with the delivery of a order which was OFD but delayed Jc had a check irrelevant probing for the alternative no. made as cx confimred that she has already provided it. Failed to portray Empathy when necessary, Incorrect Dispostions selected"
   },
   {
    "query": "GWD (Gold Weight Difference) Refund",
    "score": 75,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx contacted us in regards with the GWD concern Jc had a check over the details and provided the information about the refund Better phrasing along with it need to work on the understanding skill (Failed to take ownership on resolution - BOD)"
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Retention Cx had a return request rasied and contacted us to know the status of it Jc had a check did the necessary probing trying to retain however as cx wanted to proceed with the return needful was done Need to inform the complete return procedure timeline (Timely apology, Have a acknowledgement msg sent for a specific query)"
   },
   {
    "query": "Return Initiation / Request",
    "score": 50,
    "ncf": false,
    "date": "17 Sep",
    "comment": "Cx wants to know rge refund upate for the Product # N26234E9 and the refund has been initiated on 26th Aug and JC informed that she will be arranging the pick up and will share the TP asap, wrong inform and One View probing missed. BOD."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "18 Sep",
    "comment": "Order delivery status # X-NC58226B and over the chat was fine and JC informed the delay in deivery to the CX but the Order was delivered on the next day."
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good work!!"
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good work!!"
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good one"
   },
   {
    "query": "Repair Request",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Cx wants to know regarding the SHAYA repair and jC informed the delay in process and the repair is on hold, Cx agreed to wait."
   }
  ],
  "paramCaseMap": {
   "ss": [
    0,
    6,
    7,
    8,
    11,
    13,
    16,
    17
   ],
   "etq": [
    5,
    8,
    9,
    10
   ],
   "prob": [
    2,
    6,
    11,
    16,
    19
   ],
   "sol": [
    0,
    2,
    11,
    14,
    18,
    19
   ],
   "fu": [
    11
   ],
   "tag": [
    1,
    12,
    16
   ]
  }
 },
 "kareemullahm": {
  "name": "Kareemullah_M",
  "initials": "KM",
  "color": "#b8860b",
  "cq": 84,
  "audits": 13,
  "ncf": 0,
  "totalErrors": 15,
  "params": {
   "ss": 5,
   "etq": 2,
   "prob": 4,
   "sol": 2,
   "fu": 1,
   "tag": 1
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 3 of 13 audits, for example on the Return Initiation / Request case (14 Sep). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology in the first response changes the tone of the whole interaction."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Lack of ownership on resolution flagged in 2 of 13 audits, for example on the Order Cancellation case (12 Sep). Own the resolution end to end: raise the right request, set a clear timeline and make sure the customer knows exactly what happens next."
   },
   {
    "cat": "etq",
    "label": "Etiquette",
    "text": "Delayed or incomplete greeting/response flagged in 2 of 13 audits, for example on the GWD (Gold Weight Difference) Refund case (13 Sep). Open with a complete greeting and respond promptly. Delayed first responses set a poor tone."
   }
  ],
  "cases": [
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "09 Sep",
    "comment": "Cx wants to know regarding the delivery of the TAH order and JC checked and informwd the EDD to the Cx. JC needs to owen an pology for the Cx feels its getting delated."
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "09 Sep",
    "comment": "Cx needs to know the Order delivery status and JC checked nd informed that he will make sur the Order is getting delivered asap and SR has been raised. Need more empathy in call."
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "09 Sep",
    "comment": "Cx wants to know regaridng the refund update and jC shared the details."
   },
   {
    "query": "Order Cancellation",
    "score": 75,
    "ncf": false,
    "date": "11 Sep",
    "comment": "Cx contacted us to have his order cancelled / change the delivery address Jc had a check initally missed to understand and irrelevant probing done - May I know if you will be able to pick it up from the store now ? Later as cx required to proceed with the cancellation needful was done However could have tried to retain by pitching for alternative design"
   },
   {
    "query": "Order Cancellation",
    "score": 40,
    "ncf": false,
    "date": "12 Sep",
    "comment": "Cx contacted us in regards with the delivery of her order were she wanted the delivery at the earliest. Jc did the necessary probing however Delay in probing for the details that the delivery reflected as 10th Oct. No records of the refund raised refleted - BOD for NCF, need to use better phrase Avoid personal conversation via private note"
   },
   {
    "query": "GWD (Gold Weight Difference) Refund",
    "score": 56,
    "ncf": false,
    "date": "13 Sep",
    "comment": "Cx contacted us in regards with the refund of her GWD. Jc had a check and informed that the same would be reversed to profile. Always try acknowledging the query and then assit the cx,Avoid delay response else keep the cx informed how much time would it take, Incorrect info about the refund to profile was conveyed"
   },
   {
    "query": "Return Initiation / Request",
    "score": 67,
    "ncf": false,
    "date": "14 Sep",
    "comment": "Cx contacted us in regards with a product which got broke. Jc need to apologise specially for the product being broke aprt from the apology for delayed response. Probing in better way how did this happen and requesting to share the images. (Incorrect Dispostions selected - BOD)"
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 95,
    "ncf": false,
    "date": "14 Sep",
    "comment": "Cx contacted us in regards with the delivery of her shaya order as well as about the credit balance and coupon code generation. Jc had a check relevant probing done as well as followed up on this with the back end team and had the issue resolved Were cx even appricialted ths Jc with a WOW, However incorrect Dispostions selected"
   },
   {
    "query": "Order Tracking / Status",
    "score": 94,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Retention Cx wanted to get update on her shaya order as it was cancelled by the system. JC checked & found the order was cancelled & with incomplete info transferrd the chat to other team. without cx concern"
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "15 Sep",
    "comment": "CX was looking for refund in 15 days MB for her Order purchased from Store and JC has informed thar only exchange is possible for Store Order ad refund is not possible. Cx was inactive on chat, same was closed."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Retention cx placed order for silver diamond ring the order got auto cancelled, JC assisted the cx with the profile bal being added to the profile. also helped the cx in placing new order."
   },
   {
    "query": "General Policy Query",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Cx has has done the Payment for TC and the same is not reflectin in app, JC checked and informed that we had received the payment for TC and teh same will be reflecting in CL app asap. Cx left the chat and due to no response the chat was closed."
   },
   {
    "query": "General Policy Query",
    "score": 88,
    "ncf": false,
    "date": "22 Sep",
    "comment": "Cx wish to have the POP Cancelled and JC informed the details. Need empathy ad needs to check the reason for the cancellation."
   }
  ],
  "paramCaseMap": {
   "ss": [
    0,
    1,
    3,
    5,
    6
   ],
   "etq": [
    5,
    8
   ],
   "prob": [
    3,
    4,
    6,
    12
   ],
   "sol": [
    4,
    5
   ],
   "fu": [
    4
   ],
   "tag": [
    7
   ]
  }
 },
 "yasmeenk": {
  "name": "Yasmeen_K",
  "initials": "YK",
  "color": "#db2777",
  "cq": 82,
  "audits": 25,
  "ncf": 0,
  "totalErrors": 28,
  "params": {
   "ss": 10,
   "etq": 1,
   "prob": 6,
   "sol": 10,
   "fu": 0,
   "tag": 1
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 6 of 25 audits, for example on the Refund Status / Delay case (16 Sep). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology in the first response changes the tone of the whole interaction."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Incomplete information flagged in 5 of 25 audits, for example on the General Policy Query case (09 Sep). Close the information gap completely: share the full process, TAT and next steps, and address every point the customer raised."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missing positive/ownership phrases flagged in 4 of 25 audits, for example on the Repair Request case (14 Sep). Use ownership phrases such as \"I will personally check this for you\" or \"Let me make sure this gets resolved\" instead of neutral or negative wording."
   }
  ],
  "cases": [
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "27 Aug",
    "comment": "Over all a fine Retention chat"
   },
   {
    "query": "Repair Status / Logistics",
    "score": 62,
    "ncf": false,
    "date": "31 Aug",
    "comment": "Cx needs upate on the repair product and the JC needs to check the details and inform the Cx accordingly instead the JC informed the Cx that product has been reched store and post that informed that she will inform the team to check and do the needful."
   },
   {
    "query": "Payment Reversal / General Refund",
    "score": 75,
    "ncf": false,
    "date": "02 Sep",
    "comment": "Cx contacted us as she had a order placed but due to payment issue the order was not confirmed Jc had a check over the details and probed however could have also mentioned that in case if any amount is deducted the same would be auto reversed in 2-3 working days Apology in specification with the issue she faced was to be made (Dispostions - BOD)"
   },
   {
    "query": "15-Day Exchange",
    "score": 67,
    "ncf": false,
    "date": "02 Sep",
    "comment": "Cx was looking to get back her product which was already given under echange. Jc missed to do the oneview probing as well as need to modify canned response as per cx query by phrasing it better Also could have apologised (Dispostions - BOD)"
   },
   {
    "query": "Payment Reversal / General Refund",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx has done the Payment for TC and the same is not reflecting, JC checked and confirmed that we had received the Payment and the same will be updated with in 24-48 hrs."
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx has placed an Order and the same is not yet delivered and Cx needs the upate on the same and jC has raised the SR and informed the Order will be delivered asap. Cx was asking on the GWD and JC informed the details and TAT for refund but the amount Cx has paid and invoice value ad GWD needs to be informed more clealy Need more paology on chat and probing to solution needs to be done."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "CX needs the Order status # EZPATBCR1D87R-JM ad JC checked and raised the SR and its an Order in transit ad shipped on 02nd Sep,TAT informed by JC."
   },
   {
    "query": "General Policy Query",
    "score": 88,
    "ncf": false,
    "date": "05 Sep",
    "comment": "Cx was not able to login o TC ad JC informed the details and assisted the Cx to login but the Cx was not able to login. JC informed the Cx to login via the registered email and phone no it will be more beter that JC shared the details on the chat and reconfirm with the Cx. BOD."
   },
   {
    "query": "Repair Charges Dispute",
    "score": 100,
    "ncf": false,
    "date": "07 Sep",
    "comment": "CX was not fien with the repair charges and said that we are looting the Cxs and finally Cx agreed for the charges and JC needs to be a littlle more active on chat and also use positive phrases like since its recasting and need extra gold to be used the charges will nbe appicable etc."
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 75,
    "ncf": false,
    "date": "09 Sep",
    "comment": "Cx has placed an Order and done with the Payment but the same is not reflecting later the Order was confirmed on 08th Sep and preparing for dispatch. JC checked like if the Payment has been debited and details but the Cx was not actove on chat and closed. Need to seek paology and have positive phtases on chat."
   },
   {
    "query": "General Policy Query",
    "score": 50,
    "ncf": false,
    "date": "09 Sep",
    "comment": "cx purchased soli ring wanted to get certificate & needed information. need to understand the cx query & address the cx issue accordingly. the connect was missing on the chat JC need more understanding in query handling"
   },
   {
    "query": "Order Cancellation",
    "score": 80,
    "ncf": false,
    "date": "11 Sep",
    "comment": "Retention Cx had contacted us to have her order cancelled. Jc did the necessary probing by retaining the cx and raising the required ticket. Avoid grammatical mistake, Avoid using phrases which reflects as commitment of delivery or refund within the cx's required timeline Timely apology"
   },
   {
    "query": "Repair Request",
    "score": 62,
    "ncf": false,
    "date": "14 Sep",
    "comment": "Cx contacted us in regards with the product which was broken. Jc had a check and initally Irrelevant probing for the order ID done Need to use more of better phrases - Please kindly visit store as they will check on the order and help you as if its our mistake in making, As online repair is been stopped we cannot have it online pickup ma'am Incorrect info - out of warranty"
   },
   {
    "query": "Order Tracking / Status",
    "score": 80,
    "ncf": false,
    "date": "14 Sep",
    "comment": "Cx had a order and contacted us to have the order delivered on the same day Jc had a check over the details, raised a ticket and informed that we would try to have it done at the earliest Grammatical mistake - But i cannot give confirmation on it as our team will surely work on it, Better way of phrasing to be done if cx have already confirmed the order ID*I believe you are referring to order id* Could have shared the live update of the product from were exactly it is coming from"
   },
   {
    "query": "Return Initiation / Request",
    "score": 67,
    "ncf": false,
    "date": "15 Sep",
    "comment": "JC has checked with the Cx the reason for the return but no Retetion effort on chat d pick up for the product has been arranged. SR has been arranged and no eteinon effor on chat."
   },
   {
    "query": "Refund Status / Delay",
    "score": 94,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx needs to know regarding the refund update and JC checked and informed the Cx that the product is in QC and once the same is completed the refund will be processed. Cx agreed and over all good chat but rush on chat needs to be avoided."
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 100,
    "ncf": false,
    "date": "15 Sep",
    "comment": "cx order was delayed so she had to reach multiple time"
   },
   {
    "query": "Order Cancellation",
    "score": 69,
    "ncf": false,
    "date": "16 Sep",
    "comment": "Retention Cx contacted us to have her order cancelled due to weight discrepancy post it was disposed. Jc had a check over the details tried to retain however could have taken additional ownership by providing the accurate info by trying to get the price break up if not could have highlighted that the weight of the diamond was increased Incorrect Dispostions selected"
   },
   {
    "query": "Refund Status / Delay",
    "score": 62,
    "ncf": false,
    "date": "16 Sep",
    "comment": "Cx contacted us in regards with the refund against her order which was cancelled. Jc missed to have a accurate check the order was not auto cancelled but it was cancelled by a IB agent. Bases on that lack of probing done Need to apologise in such scenarios (Clear pharing need to be done - As per banking norms the refund will initiate in your account in next 10-15 days)"
   },
   {
    "query": "GWD (Gold Weight Difference) Refund",
    "score": 88,
    "ncf": false,
    "date": "16 Sep",
    "comment": "Cx contacted us to know about the GWD refund Jc had a check over the details and provided the generic information wereas detail info by mentioning the refund amount could have been done (If cx have already mentioned the order ID in her query then this phrase is to be modified - I believe you are referring to order id)"
   },
   {
    "query": "GWD (Gold Weight Difference) Refund",
    "score": 88,
    "ncf": false,
    "date": "18 Sep",
    "comment": "Cx has placed an Order and claims that there is an GWD in the Order ad needs to know the reason for the same. JC informed the Cx that due to weight incerase or decrease the same might occur and JC informed the details woith the Cx. JC needs to be a little more patience on chat."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good work!"
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good work!!"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good work!!"
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Due to delay in delivery Cx wants the Order to be cancelled and JC was checking the reason for the Cxancellation but Cx was inactive on chat and marked dislike. JC was checking with the Cx for the cancellation and Cx has informed the reason for the cancellation to Mtr. Kareem. No high chat flow and it was already mentioned that \" HIGH CHAT FLOW\" and thats the reason for the delay in response."
   }
  ],
  "paramCaseMap": {
   "ss": [
    2,
    3,
    5,
    9,
    10,
    11,
    12,
    13,
    18,
    20
   ],
   "etq": [
    15
   ],
   "prob": [
    1,
    3,
    5,
    7,
    12,
    18
   ],
   "sol": [
    1,
    2,
    10,
    11,
    12,
    13,
    14,
    17,
    19,
    24
   ],
   "fu": [],
   "tag": [
    17
   ]
  }
 },
 "priyadarshinijp": {
  "name": "Priyadarshini_Jp",
  "initials": "PJ",
  "color": "#16a34a",
  "cq": 79,
  "audits": 30,
  "ncf": 1,
  "totalErrors": 39,
  "params": {
   "ss": 14,
   "etq": 7,
   "prob": 7,
   "sol": 10,
   "fu": 1,
   "tag": 0
  },
  "aois": [
   {
    "cat": "ss",
    "label": "Soft Skills · NCF",
    "text": "1 NCF this month on 15-Day Exchange. Read the full chat and check any ongoing email or ticket before answering. Understand exactly what the customer is asking, then own the resolution and set clear expectations on what happens next."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 8 of 30 audits, for example on the 15-Day Exchange case (21 Sep). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology in the first response changes the tone of the whole interaction."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missing positive/ownership phrases flagged in 5 of 30 audits, for example on the Order Tracking / Status case (16 Sep). Use ownership phrases such as \"I will personally check this for you\" or \"Let me make sure this gets resolved\" instead of neutral or negative wording."
   }
  ],
  "cases": [
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "27 Aug",
    "comment": "Over all a fine Retention chat"
   },
   {
    "query": "General Policy Query",
    "score": 88,
    "ncf": false,
    "date": "02 Sep",
    "comment": "Cx had a concern in regards shaya order's delivery were she required a carry back for online order. Jc informed that the packing would be in *it will be neat and clean with an appreciating look* Better phrasing could have been made (Lack of ownership - BOD, Specific apology)"
   },
   {
    "query": "Return Initiation / Request",
    "score": 92,
    "ncf": false,
    "date": "02 Sep",
    "comment": "Cx contacted us to return one of her order Jc had a check did the necessary probing however later as cx was inactive chat was closed. Always need to sent the closing msg post 5 min of the last msg sent"
   },
   {
    "query": "GWD (Gold Weight Difference) Refund",
    "score": 94,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Over all a fine chat but before closing the chat FA needs to be checked,"
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx has placed an Order # EZWRLHMK5464V-JM and un that one of the SKU ha sbeen dispatched and one of them is still pending. JC informed that she has raised the issue with the team to hav ethe Order dispatched and delivered soon. SR raised and Order is yet to be dispatched."
   },
   {
    "query": "Shaya Wrong product recieved",
    "score": 38,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx has placed an Order for Necklace and received an Kychain instad of the same as informed by the Cx and Cx has shared the images of the same. JC seeked the unpacking vidoes from the Cx and where as the Cx left the chat aor due to no response the same was closed. JC was suppose to raise the PD, BOD since New JC."
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx has not received the delivery of the product ad irate and CX said that the her Phone no is always rechable and she has not received the call for the delivery and JC informed that she has escalated the issue and SR raised and order is still OFD now."
   },
   {
    "query": "Return Initiation / Request",
    "score": 67,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx has received an product in RG instead the Cx has placed for YG and JC checked with the Cx that we can have the pick up done or Cx can get the product dropped in the store. Need to check for the 15 days exchange and picth Retention. Missed."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx was asking for the return of the Order and JC checked the reason for Return and Cx was inactive or no reaponse and the chat was closed."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "05 Sep",
    "comment": "Over all a good Retention chat."
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 75,
    "ncf": false,
    "date": "09 Sep",
    "comment": "Cx has placed an Order for SHAYA # X99D39C2 and not received the delivery of the same. Courier person didnt delivered the Order informoing that CX no was not reachable and Cx said that her no is reachable and rets of the Online Orders are getting delivered. JC informed the Cx hat he has raised the issue with the logistics ad will make the delivery will be attamoted with in 24 hrs ad finally the Order was delivered on 07th Sep. Need positive phrases and empoathy on chat."
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "09 Sep",
    "comment": "Cx has returned teh product and not received the refund, JC checked nd informed the details and refund TAT. Return reason and Retentin effort not found BOD. JC needs to check the reason for the return and inform the details, Delay in chat reason not updated. Need empathy non chat."
   },
   {
    "query": "Tresure chest / POP",
    "score": 75,
    "ncf": false,
    "date": "09 Sep",
    "comment": "cx wanted to change CTC plan from icon to edge, JC informed the same would not be possible could have give complete info stating plan change or refund would not be possible & suggested cx with starting new plan for the same. could have avoided repet in this case."
   },
   {
    "query": "Delivery related",
    "score": 100,
    "ncf": false,
    "date": "11 Sep",
    "comment": "Cx Edd was missed & wanted delivery update. was upset as the order was delayed."
   },
   {
    "query": "Order Tracking / Status",
    "score": 80,
    "ncf": false,
    "date": "14 Sep",
    "comment": "Cx contacted us in regards with the delay in the delivery of her order. Jc had a check and provided the status of it however incorrect info provided that *gets delivered to the store as soon as possible* Prolonging of chat observed in the beginning"
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Over all a fine Retention chat"
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx wish to return the product and JC needs to check the product details and probe accordinglty.Need to check the product that the Cx wish to return the product and Order no needs to be probed correctly. BOD."
   },
   {
    "query": "Digi Gold",
    "score": 92,
    "ncf": false,
    "date": "16 Sep",
    "comment": "Cx contacted us in regards with the digi Gold which she sold. Jc had a check did the necessary probing however later as cx was inactive chat was closed If delayed response was avoided then the chat would have closed immediately."
   },
   {
    "query": "Order Tracking / Status",
    "score": 50,
    "ncf": false,
    "date": "16 Sep",
    "comment": "Cx had a order placed via store and contacted us in regards with the delivery of her order Jc had a check and as required raised a ticket. Avoid grammatical mistakes, Better ownership phrase to be used, As there was no response on the ticket raised could have followed up on it Need to avoid delayed response If cx have already mentioned the order ID in her query then this phrase is to be modified - I believe you are referring to order id"
   },
   {
    "query": "Refund Status / Delay",
    "score": 70,
    "ncf": false,
    "date": "16 Sep",
    "comment": "Cx contacted us to know the status of her refund against a order returned at the store under LTB. Jc had a check and as required informed to have the details updated Need to avoid delayed response, Missed to apologise for delayed response, Better phrasing need to be done"
   },
   {
    "query": "Order Tracking / Status",
    "score": 60,
    "ncf": false,
    "date": "16 Sep",
    "comment": "Retention Cx contacted us in regards with the delay in the delivery of her order Jc had a check however as the delivery date was revised revision in the delivery date was due to the Addressed incorrectly as Ma'am, The issue was quite close to the store location, ma'am. Incorrect Dispostions selected - BOD"
   },
   {
    "query": "Return Initiation / Request",
    "score": 50,
    "ncf": false,
    "date": "16 Sep",
    "comment": "Cx contacted us as she was looking to return her product Jc had a check, tried to probe to retain however later as cxwanted to visit the store needful was done Also when she mentioned that she would prceed with the return at the store could have mentioned that she could look for exchange first else proceed with return at the store Avoid typo error, Better phrasing - this will be whole process ma'am, can we proceed on this ?, Need to mention the cx to drop the product at the store within 15 days from the date of delivery"
   },
   {
    "query": "Order Tracking / Status",
    "score": 62,
    "ncf": false,
    "date": "18 Sep",
    "comment": "Cx wants to know regarding the Order # CF9FDEBB and JC checked and informed the Cx that Order ha sbeen cancelled due to the tech issue and refund will be done or amoujt will be added to Cx profile once the product is returned to us, but the CX left the chat. Since the KF was not raised BOD. Need more apology and empathy on chat and need to do valid probing on the correct order no details post checking the CX query."
   },
   {
    "query": "Return Initiation / Request",
    "score": 69,
    "ncf": false,
    "date": "18 Sep",
    "comment": "Over all a fine chat Cx wants to know the refund updarte and JC informed the CX that the same has bene added to the Cx profile and informed how the same can been checked. Cx needs to knowmthe pick up details of teh anotehr order and JC informed that pick up is not JC informed to visit the store and drop the product instead the JC was suppose to raise the pick up no PVT npte mentioned in the chat that teh issue is facing in WS, BOD. Chat was closed due to no response but the JC needs to check on FA before closing the chat."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Cx needs the update on the Failed pick up and JC was checking the details and Cx was not responsive on chat since closed and Cx was connected with John and he has checked and shared the update to the Cx."
   },
   {
    "query": "Whatsapp audit",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Customer was unable to login, OTP error. Priyadarshini followed the right process until the customer became inactive."
   },
   {
    "query": "15-Day Exchange",
    "score": 0,
    "ncf": true,
    "date": "21 Sep",
    "comment": "Priya D handled the post-sale chat. The agent discovered that when the order was cancelled while in the \"preparing for dispatch\" stage, it was wrongly categorized as an exchange instead of a return, which blocked the profile balance credit. While Priya created an internal service request (#SR-2068902) to fix this error, she completely failed to manage customer expectations. She repeatedly sent canned \"don't worry\" templates, ignored the customerâ€™s explicit deadline to purchase the gift today, failed to give a specific timeline until pressed multiple times (finally quoting 24 hours), and abruptly attempted to close the chat while the customer was actively seeking immediate relief."
   },
   {
    "query": "Payment Reversal / General Refund",
    "score": 83,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good chat but a small AOI would be to notify the customer that incase of any debit on payment, you'd be refunded back shortly."
   },
   {
    "query": "Whatsapp audit",
    "score": 100,
    "ncf": false,
    "date": "22 Sep",
    "comment": "Good work"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "24 Sep",
    "comment": "Customer wanted to track the order's status"
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    4,
    5,
    10,
    11,
    14,
    16,
    18,
    19,
    20,
    21,
    22,
    23,
    26
   ],
   "etq": [
    2,
    3,
    17,
    18,
    19,
    23,
    26
   ],
   "prob": [
    5,
    11,
    12,
    16,
    18,
    20,
    22
   ],
   "sol": [
    5,
    7,
    12,
    14,
    18,
    20,
    21,
    23,
    26,
    27
   ],
   "fu": [
    18
   ],
   "tag": []
  }
 },
 "johnf": {
  "name": "John_F",
  "initials": "JF",
  "color": "#ea580c",
  "cq": 79,
  "audits": 30,
  "ncf": 1,
  "totalErrors": 40,
  "params": {
   "ss": 16,
   "etq": 2,
   "prob": 8,
   "sol": 9,
   "fu": 3,
   "tag": 2
  },
  "aois": [
   {
    "cat": "sol",
    "label": "Solution & Rec. · NCF",
    "text": "1 NCF this month on Order Tracking / Status. Read the full chat and check any ongoing email or ticket before answering. Understand exactly what the customer is asking, then own the resolution and set clear expectations on what happens next."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 8 of 30 audits, for example on the Repair Charges Dispute case (21 Sep). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology in the first response changes the tone of the whole interaction."
   },
   {
    "cat": "prob",
    "label": "Probing",
    "text": "Irrelevant or insufficient probing flagged in 6 of 30 audits, for example on the Return Initiation / Request case (02 Sep). Probe with purpose: ask the questions that confirm the order, the exact concern and what the customer expects before giving a resolution."
   }
  ],
  "cases": [
   {
    "query": "Shaya Wrong product recieved",
    "score": 62,
    "ncf": false,
    "date": "27 Aug",
    "comment": "Cx claims that she has received an wrong product and wish to return the same and JC tried Retention but Cx wish to have the product returned and needs mb. JC informed the pick up infor and refund TAT but the real image needs to be collected from the Cx and raised PD, JC did the same later but real image checking missed. BOD."
   },
   {
    "query": "Order Cancellation",
    "score": 88,
    "ncf": false,
    "date": "02 Sep",
    "comment": "Cx had contacted us as she was looking for the cancellarion of her Shaya order. Jc had a check and informed the cx that as the request is already been raised the timeline of the refund was informed. Missed to apologise for delay response"
   },
   {
    "query": "Return Initiation / Request",
    "score": 50,
    "ncf": false,
    "date": "02 Sep",
    "comment": "Cx had a return request raised and the same wasn't successful at our end so contacted us due to which pick up didn't take place Jc informed the reason however lack of ownership reflected in terms with following up on the ticket Irrelevant probing for the order ID done"
   },
   {
    "query": "Refund Status / Delay",
    "score": 75,
    "ncf": false,
    "date": "02 Sep",
    "comment": "Cx contacted us to know about the refund status of her order. Jc missed to check on the active order with the mobile no and probe accordingly. Lack of ownership reflected"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx Order # M1B69B9D delivery has bene failed and JC checked and raised an SR and Order was delivered, Over all a find chat."
   },
   {
    "query": "Refund Status / Delay",
    "score": 86,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx has cancelled the Order and needs the refund to be processed in an different Bank account and the same has been added by the Cx in the app as well. JC tried for Retention but the same could be avoided beca Cx said that he needs the amount to be refunded asap its for an emergency. BOD. Refund on process TAT informed 7-10 working days."
   },
   {
    "query": "Refund Status / Delay",
    "score": 86,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx has cancelled the Order and needs the refund to be processed in an different Bank account and the same has been added by the Cx in the app as well. JC tried for Retention but the same could be avoided beca Cx said that he needs the amount to be refunded asap its for an emergency. BOD. Refund on process TAT informed 7-10 working days."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx has placed an Order in the Month of July and teh same is getting delayed for the dispatch and delivery and JC checked and informed the diapathc will be done on 02nd Sep. As per the SR the EDD is 02nd Sep but still not dispatched."
   },
   {
    "query": "Repair Request",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx wants the repair update for the Order and the EDD has been missed and the product is not delivered to the store, JC raised an SR and no upate received for the same and jC has informed that he will have the same escalated and will delivery teh Order post repair asap to the Cx. Still the issue is no resolved."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Over all the JC has traied for the Retention but Cx was not happy with the product and wish to return and refund the amount she has paid."
   },
   {
    "query": "Return Initiation / Request",
    "score": 75,
    "ncf": false,
    "date": "05 Sep",
    "comment": "Cx has placed an Order ad maked RTO and refund yet to be done and Cx needs to know the refund update. JC was supose to check the reason for the cancellation and inform the refund up date. JC informed once the product is returned to us the refund wil be initiated. Need valid probing and no apology on call."
   },
   {
    "query": "General Policy Query",
    "score": 75,
    "ncf": false,
    "date": "09 Sep",
    "comment": "Cx has enrolled for POP for Rs.2k and post paying the same Cx wish to hav ethe same cancelled and needs refund. JC informed that the same cant been done as per policy and can been used for Jewl purchase. HC needs to seek apology and use positive phrases on call to inform the Cx that only the Payment ca been used in purchase of Gold not refund will be done. Company will be giving one mont payment from company side to the Cx and on redemption Cx can make use of the same."
   },
   {
    "query": "Order Tracking / Status",
    "score": 88,
    "ncf": false,
    "date": "09 Sep",
    "comment": "Cx wants to know the Order delivery and the same is not getting reflected in the CL App as informed by the CX. JC checked and informed that the Order is getting OFD and delivered on 27th Aug. JC needs to seek apology and use positive phrases on chat when the Cx was facing issue in tracking the Order."
   },
   {
    "query": "Order Tracking / Status",
    "score": 65,
    "ncf": false,
    "date": "09 Sep",
    "comment": "Cx wanted to track & know the status of the order. JC needs to concentrate on the chat, need to connect with the cx & assure with correct information. sounded monotonus also avoid repetation. order was Out of delivery so should have shared possible TAT for delivery."
   },
   {
    "query": "GWD (Gold Weight Difference) Refund",
    "score": 70,
    "ncf": false,
    "date": "11 Sep",
    "comment": "Cx contacted us claiming that she has not received the GWD refund against the order delivered in the month of August. Jc had a check and informed the required details. Initially irrelevant probing done even when cx mnetioned her concern clearly, Always need to mention the date on which refund was processed from pur end and how many days it might take for it to reflect in her account. Alternative phrase to apologise need to be used, I'm really sorry for that"
   },
   {
    "query": "Repair Status / Logistics",
    "score": 55,
    "ncf": false,
    "date": "11 Sep",
    "comment": "Cx contacted us to know the status of her repair order. Jc had a check and informed the initial visible details however as cx wanted to know about the additional details follow up was takedn but delayed follwo up was done Need to work on the understanding skill that cx wanted the delivery of this order to her address Missed to inform the accurate details required by the cx about the weight"
   },
   {
    "query": "Order Tracking / Status",
    "score": 0,
    "ncf": true,
    "date": "11 Sep",
    "comment": "Cx contacted us to know the status of her order which was delayed. Jc had a check over the details however failed to take the ownership as per the ongoing mail hence NCF. Incorrect Dispostions selected"
   },
   {
    "query": "Return Initiation / Request",
    "score": 83,
    "ncf": false,
    "date": "11 Sep",
    "comment": "Cx contacted us as she was looking to retunr one of her product. JC had a check did the necessary probing trying to retain the cx however later as cx was inactive chat was closed Need to use apology phrase only when required - *I'm really sorry that, I hope that you are referring to the order ID # W65B344D SUNSHINE Diamond Band*"
   },
   {
    "query": "Lifetime Buyback (LTB)",
    "score": 75,
    "ncf": false,
    "date": "11 Sep",
    "comment": "cx wanted to go for LTB, however due to system issue JC was not able to raise the product return pick up request from LTE. So the cx was annoied & reached multipe time on the chat."
   },
   {
    "query": "GWD (Gold Weight Difference) Refund",
    "score": 75,
    "ncf": false,
    "date": "13 Sep",
    "comment": "Cx contacted us in regards with the refund of her GWD. Jc had a check and provided the accurate details preciously, Could have used the better way to explain by timely apology Unnecessary prolonged the chat were the clarity on the refund amount could have been given in the very beiginning of the chat insted. (Sharing the Price break up wasn't required, Delayed response - BOD)"
   },
   {
    "query": "Return Initiation / Request",
    "score": 62,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx has raied an pick up for her Order and the same is not picked up and Cx is irate and JC informed that will have the pick up asap. JC missed to check the reason for the return and no Retention effort on chat."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Over all a fine chat and JC has tried for the Retention but Cx needs refund only."
   },
   {
    "query": "Store Complaint",
    "score": 75,
    "ncf": false,
    "date": "18 Sep",
    "comment": "Cx has cancelled an Order but its an Store Order ad JC informed that she needs an call back for the same and JC has informed the Cx that he has arragned the call back from the store tean and Cx will be receiving an call for the same. But the Cx has shared the Phone no that she needs an call back JC missed to share the same. Need more Listening/Understanding skills."
   },
   {
    "query": "Shaya Product Quality Issue",
    "score": 100,
    "ncf": false,
    "date": "18 Sep",
    "comment": "Cx needs the SHAYA product to be repaired and needs the repair to be done asap, JC informed that the SHAYA repair is nt yet started and once its starts will proceed with repair."
   },
   {
    "query": "Order Cancellation",
    "score": 75,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Cx needs to know the Order delivery status # RC3B9C22 and JC checked and before informing the details the Cx left the chat. Order is getying dispatched nd getting delivered to Cx on 26th Sep and Cx wish to have the Order cancelled due to delay and JC was suppose to probe and inform the details correctly to the Cx. Need valid probing."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good work!"
   },
   {
    "query": "General Policy Query",
    "score": 88,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good work! AOI - Should use better phrases when the customer said will never purchase or when the cx was unhappy with our product details description. A positive ownership statment would have been appriciated."
   },
   {
    "query": "Whatsapp audit",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good work on an iRate customer."
   },
   {
    "query": "Repair Charges Dispute",
    "score": 50,
    "ncf": false,
    "date": "21 Sep",
    "comment": "John F greeted the customer, stated the total repair cost of â‚¹3,685, and directly asked if they wanted to proceed with repairs. When the customer requested to speak with the team, John redirected the customer to the general helpline number without probing into the root cause of their dissatisfaction, explaining the price breakdown (e.g., gold weight addition, recasting charges available in OneView), or offering a personalised call."
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "22 Sep",
    "comment": "Good work!!"
   }
  ],
  "paramCaseMap": {
   "ss": [
    1,
    5,
    6,
    10,
    11,
    12,
    13,
    14,
    15,
    17,
    18,
    19,
    22,
    24,
    26,
    28
   ],
   "etq": [
    13,
    18
   ],
   "prob": [
    0,
    2,
    3,
    10,
    14,
    20,
    24,
    28
   ],
   "sol": [
    0,
    2,
    3,
    13,
    14,
    15,
    16,
    20,
    28
   ],
   "fu": [
    2,
    15,
    16
   ],
   "tag": [
    15,
    16
   ]
  }
 },
 "vyasn": {
  "name": "Vyas_N",
  "initials": "VN",
  "color": "#4f46e5",
  "cq": 77,
  "audits": 30,
  "ncf": 2,
  "totalErrors": 35,
  "params": {
   "ss": 10,
   "etq": 2,
   "prob": 6,
   "sol": 14,
   "fu": 1,
   "tag": 2
  },
  "aois": [
   {
    "cat": "sol",
    "label": "Solution & Rec. · NCF",
    "text": "2 NCFs this month on Order Tracking / Status, Points / Loyalty Redemption (Xclusive / Encircle). Read the full chat and check any ongoing email or ticket before answering. Understand exactly what the customer is asking, then own the resolution and set clear expectations on what happens next."
   },
   {
    "cat": "ss",
    "label": "Soft Skills",
    "text": "Missed empathy flagged in 6 of 30 audits, for example on the Store Complaint case (27 Aug). Acknowledge the customer's situation and apologise for any delay or inconvenience before moving to the process. A sincere, specific apology in the first response changes the tone of the whole interaction."
   },
   {
    "cat": "sol",
    "label": "Solution & Rec.",
    "text": "Lack of ownership on resolution flagged in 5 of 30 audits, for example on the Order Tracking / Status case (03 Sep). Own the resolution end to end: raise the right request, set a clear timeline and make sure the customer knows exactly what happens next."
   }
  ],
  "cases": [
   {
    "query": "Store Complaint",
    "score": 62,
    "ncf": false,
    "date": "27 Aug",
    "comment": "Cx has placed an Store Order # EZDELSTX8FF3E-JR and wish to have the returned in 15 days MB since her Sister didnt liked the design, need apology missed and JC informed the Cx to visit the store since its sn STORE ORDER limited access. JC was suppose to inform the cx for SO only 15 days exchanmge is possible no refund will be done, missed. Cx visited store and 15 days exchange done."
   },
   {
    "query": "Tresure chest / POP",
    "score": 62,
    "ncf": false,
    "date": "31 Aug",
    "comment": "Cx contacted us in regards with the payment of the treasure chest payment. Jc had a check over the details and probed if she wants to to have the auto debit disabled. However could have also provided the additional information that how auto debit proceed when failed. Missed to apologise"
   },
   {
    "query": "Credit Balance",
    "score": 55,
    "ncf": false,
    "date": "31 Aug",
    "comment": "Cx had returned a product at the store and was informed that there is a profile balance of Rs.200/- and so cx contacted us to know more about it. Jc failed to take the ownership by having a check and informing basic details from our end and then arranging a CB from the store. Need to use more of better ownership phrases, Incorrect disposition, Chat flow was moderate and as per that could have replied promptly"
   },
   {
    "query": "Return Initiation / Request",
    "score": 83,
    "ncf": false,
    "date": "02 Sep",
    "comment": "Retention Cx was looking to return her Shaya order and so contacted us. JC had a check missed to apologise but did the necessary probing to retain the cx however later as the cx was inactive chat was closed"
   },
   {
    "query": "Order Tracking / Status",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx wants yo know regarding the delivery update for his Order and TAT informed and cx was happy with the upfdate informed by JC and Order was delivered on the same day.."
   },
   {
    "query": "Shaya Wrong product recieved",
    "score": 75,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx has received an wrong product and wish to return the same. JC checked for the Retention but Cx was looking for refund only and JC checked for the pick up details. Cx was not active on chat since the chat was closed. JC was suppose to check for the images of the product that Cx has received, Missed."
   },
   {
    "query": "Return Initiation / Request",
    "score": 62,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx has raised for an Return and needs the pick up to be done asap, JC checked and informed the Cx that he will be arraning the pick up asap but he missed to check the reason for the return and no retention tried on call. Order was not picked up and its was raised for the pick up again on 03rd Sep. Need ownership and Retention efforts on chat."
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx has placed 2 SKUs and wish to return one and another product to be cancelled and refund to the Bank account where as the Cx has done the Payment via CC. JC informed the Cx that the same can been done but the refund will be credited to CC only not to Bank account and Cx was irate for the same. JC checked for the reason for return and Retention tried but Cx wants to return and cancel the Order due to delay."
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "03 Sep",
    "comment": "Cx has placed an # PB53EABC in the Month of June for Platinum rign and the same is getting crafted and the EDD is getting delayed. JC needs to owe an apology and empathy for the long delay. EDD is getting revised."
   },
   {
    "query": "Order Tracking / Status",
    "score": 0,
    "ncf": true,
    "date": "03 Sep",
    "comment": "Cx needs the delivery update of the Order # EZHYDKOK965BK-JM and the product is facinbg issue and emails are going for the same and JC missed to check the details and informed the Cx that the same will be delivered with in 24-48 hrs of time. Email Sub : Picking Error #GG6OV96K4JR & Payment Not Fetched #EZDDNPCM7EEBU-JM"
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "05 Sep",
    "comment": "Cx wish to return the product and due to delay in response the Cx was irate and JC Tried for the retention but th Cx was not fine with the exchange and needs refund only."
   },
   {
    "query": "Return Initiation / Request",
    "score": 62,
    "ncf": false,
    "date": "09 Sep",
    "comment": "Cx has placed an Order # K1D26403 for return and she needs the pick up to be done at the earlist. JC checked for the Rretention but Cx needs refund only and JC was facing issue in raising or appoving pick up but later done. JC needs to inform he details clearly to the Cx and then do it because Cx was confused and better ohrases needs ti be used on chat and not like \" Don't fret\" etc, BOD."
   },
   {
    "query": "General Policy Query",
    "score": 100,
    "ncf": false,
    "date": "09 Sep",
    "comment": "Cx was not happy with the Late Charges on TC and informed that even he has made the advance payment and nt received ant credit for the same and he was not informed that the lat payment charges or the same will be affected the TC plan. JC informed the details."
   },
   {
    "query": "Lifetime Buyback (LTB)",
    "score": 75,
    "ncf": false,
    "date": "09 Sep",
    "comment": "Cx requested for LTB wanted update could have checked for the LTB status or raised LTB if required shared a complete info to the cx before closing the chat. this could have avoided JC dislike"
   },
   {
    "query": "Points / Loyalty Redemption (Xclusive / Encircle)",
    "score": 0,
    "ncf": true,
    "date": "10 Sep",
    "comment": "Cx had made a purchase against which she provided the review but the Xclusive points weren't credited against that and so contacted us. Jc probed for the order ID however missed understand the query and passed the incorrect info against that hence NCF"
   },
   {
    "query": "Payment Reversal / General Refund",
    "score": 75,
    "ncf": false,
    "date": "11 Sep",
    "comment": "Cx tried to place a order were the payment was not successful an docntacted us to know the status of it. Jc had a check over the details and informed that the same is been cancelled however by specifically apologising need to mention about the payment failure. (Disposition - Order confirmation)"
   },
   {
    "query": "Repair Request",
    "score": 88,
    "ncf": false,
    "date": "11 Sep",
    "comment": "Cx had made a purchase of a product and contacted us as she wnated to submit it for repair. Jc probed infomring to visit the store, Need to mention precisely that as online repair isn't started yet so cx is requested to make a store visit to submit the product"
   },
   {
    "query": "Shaya Wrong product recieved",
    "score": 30,
    "ncf": false,
    "date": "11 Sep",
    "comment": "Cx had a concern in regards with the wrong shaya product which was delivered and contacted us to get an update on the issue were already a complain was raised Jc failed to take the ownership as per the mail received and informed the cx that a update would be provided in so and so timeline. Could have probed and followed up with the cx as per the mail. (Better phrasing -I think you are talking about)"
   },
   {
    "query": "General Policy Query",
    "score": 92,
    "ncf": false,
    "date": "13 Sep",
    "comment": "Cx contacted us in regards with the product which was broken. Jc asked about the query however as the cx was inactive chat was closed. Such queries need to be disposed under Blank and not policy"
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx has raised an return and JC checked for tne Retention but Cx needs MB only and JC has approved the return and Retention tried and Cx said that she has placed two Order more and wish to have the same cancelled but the same has been shipped and JC missed to check the reason but Order has been delivered and Cx has not raised the return for the same. BOD."
   },
   {
    "query": "Return Initiation / Request",
    "score": 88,
    "ncf": false,
    "date": "15 Sep",
    "comment": "Cx wish to return the Order and JC checked for the Retention but Cx needs refudn only and over all a fine chat. Retention needs to be tried a little more better instead of checking with the Cx like we have 15 days exchange, we can inform TAH, CLIVE etc and Store Visit can been pitched also."
   },
   {
    "query": "Shaya Order Status / Tracking",
    "score": 88,
    "ncf": false,
    "date": "15 Sep",
    "comment": "cx shaya was delayed multiple time so she was irate & wanted refund."
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "18 Sep",
    "comment": "Cx needs to know regarding the Order cancellation refund TAT and JC informed the process. Cx said that she needs the refund asap since the Order is not delivered and it was cancelled and the refund is not yet done. Cx is irate and needs the refund asap. JC has informed the details and TAT informed."
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good work, need to work on structure of replies better."
   },
   {
    "query": "Order Cancellation",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good work!! AOI - No need of sharing a templated reply of using Credit Balance online with customer when the customer stated they would like to visit the store for purchase. Better Structure of replies are adviseable."
   },
   {
    "query": "Return Initiation / Request",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good work. AOI - Please empathise with customers when the customer says that the occasion has surpassed."
   },
   {
    "query": "15-Day Exchange",
    "score": 88,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Good work, avoid sending templated replies and make it personalised and easier to understand for customers. When the customer asked about the return value, there was no need of copy pasting the complete policy as it is available for customers to read. Instead what we could do is simplify it for the customer and share the link for our policies and further arranging a callback. This improves the customer experience."
   },
   {
    "query": "Order Tracking / Status",
    "score": 83,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Customer wanted to cancel the order, vyas informed the customer the order status. AOI - Please provide basic details like expected TAT and also notify the customer if this is not delivered before the occasion then they can cancel the order and initate a return of the same so the cx does not panic."
   },
   {
    "query": "Refund Status / Delay",
    "score": 100,
    "ncf": false,
    "date": "21 Sep",
    "comment": "Cx needs to know the refund update and product ha sbeen picked up. JC informed that the refund will be processed asap and its failed due to tech issue. JC needs to check One view and confirm is the pick up is done or not and inform the CX rather than asking the Cx and need apology for the delay happened. Refund has bene processed on the same day. BOD, Need valid probing on call."
   },
   {
    "query": "Order Tracking / Status",
    "score": 75,
    "ncf": false,
    "date": "23 Sep",
    "comment": "Cx has placed Orders and the same has been cancelled due to SYNC issue and amount paid has been added to the Cx profile and JC checked and Cx was fine with placing the New order with the same SKUs but there was only a few skus available in the WS and JC checked with the Cx for the same where as the Cx was irate and disappointed since she wont het the products placed. Cx has droppedn aemal for the same and Call back arranged from the sales team to the Cx. JC transfered the chat to Presales teams and back to back the chat was transfered that needs to be avoided."
   }
  ],
  "paramCaseMap": {
   "ss": [
    0,
    1,
    2,
    3,
    8,
    11,
    14,
    15,
    17,
    26
   ],
   "etq": [
    2,
    21
   ],
   "prob": [
    5,
    6,
    9,
    17,
    20,
    29
   ],
   "sol": [
    0,
    1,
    2,
    5,
    6,
    9,
    11,
    13,
    14,
    15,
    16,
    17,
    27,
    29
   ],
   "fu": [
    17
   ],
   "tag": [
    2,
    18
   ]
  }
 }
};
const PARAM_LABELS = {"ss": "Soft Skills", "etq": "Etiquette", "prob": "Probing", "sol": "Solution & Rec.", "fu": "Follow Up", "tag": "Tagging"};
const PARAM_SHORT = {"ss": "Soft Skills", "etq": "Etiquette", "prob": "Probing", "sol": "Solution", "fu": "Follow Up", "tag": "Tagging"};
const PARAM_COLORS = {"ss": "#ea580c", "etq": "#db2777", "prob": "#2563eb", "sol": "#dc2626", "fu": "#16a34a", "tag": "#7c3aed"};

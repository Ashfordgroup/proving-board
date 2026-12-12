(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.AiTaskCost=factory();})(typeof self!=="undefined"?self:this,function(){
"use strict";
function num(n,label){n=Number(n);if(!Number.isFinite(n)||n<0)throw new Error(label+" must be zero or more.");return n;}
function calculate(i){
 var tasks=num(i.tasks,"Tasks per month"),inTok=num(i.inputTokens,"Input tokens"),outTok=num(i.outputTokens,"Output tokens"),
 inPrice=num(i.inputPricePerMillion,"Input price"),outPrice=num(i.outputPricePerMillion,"Output price"),
 retryPct=num(i.retryPct,"Extra runs"),reviewMinutes=num(i.reviewMinutes,"Review minutes"),hourly=num(i.hourlyCost,"Hourly cost");
 var runs=tasks*(1+retryPct/100);
 var inputCost=runs*inTok/1e6*inPrice,outputCost=runs*outTok/1e6*outPrice,api=inputCost+outputCost;
 var reviewHours=tasks*reviewMinutes/60,reviewCost=reviewHours*hourly,total=api+reviewCost;
 return {runs:runs,inputTokens:runs*inTok,outputTokens:runs*outTok,inputCost:inputCost,outputCost:outputCost,apiCost:api,reviewHours:reviewHours,reviewCost:reviewCost,totalMonthly:total,costPerFinishedTask:tasks?total/tasks:0,apiPerFinishedTask:tasks?api/tasks:0};
}
return {calculate:calculate};
});

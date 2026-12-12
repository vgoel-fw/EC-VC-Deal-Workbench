// A real handoff contract, not a claim that the browser is connected to a provider.
const AI=require('../src/ai.js');
module.exports={
  name:'legora-manual-json',
  prepare:state=>AI.prepareJob(state),
  validate:(state,job,result)=>AI.validateResult(state,job,result),
  apply:(state,job,result)=>AI.acceptResult(state,job,result)
};

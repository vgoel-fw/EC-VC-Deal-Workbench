// Integration boundary only. No endpoint, credentials, SDK or network call is included.
// This example is not production authentication or authorization middleware.
module.exports=class LegoraServerAdapter {
  constructor({authorize,transport}={}){this.authorize=authorize;this.transport=transport;}
  async analyze(job,identity){
    if(typeof this.authorize!=='function'||typeof this.transport!=='function')throw Error('Approved server adapter is not configured');
    const allowed=await this.authorize({identity,context:job.context,sourceIds:job.sources.map(s=>s.sourceId)});
    if(allowed!==true)throw Error('Context/source authorization denied');
    return this.transport(job); // Implement only through an approved, actually available integration.
  }
};

import {createServer} from 'node:http'
import {createReadStream} from 'node:fs'
createServer((request,response)=>{
  if(request.url!='/students'){response.writeHead(404);response.end();return}
  response.setHeader('Content-Type','application/json')
  createReadStream(new URL('./students.json',import.meta.url)).pipe(response)
}).listen(3030,'127.0.0.1')

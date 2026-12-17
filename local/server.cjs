const {execFile}=require('child_process')
let origin
const server=require('http').createServer((req,res)=>{
res.setHeader('Cache-Control','no-store')
if('http://'+req.headers.host!==origin)return res.writeHead(403).end()
if(req.url==='/'&&req.method==='GET')return res.writeHead(200,{'Content-Type':'text/html;charset=utf-8'}).end(require('fs').readFileSync(__dirname+'/Desk.html'))
if(req.headers.origin!==origin||req.method!=='POST'||req.url!='/rate'||!(+req.headers['content-length']<=2048))return res.writeHead(403).end()
let s=''
req.on('data',d=>s+=d).on('end',()=>{
try{
let {address,city,zip}=JSON.parse(s)
execFile('/usr/bin/curl',['-q','-sS','-w','%{http_code}','--max-time','12','-K','-'],(err,out)=>{let code=err?502:Number(out.slice(-3)),body=out.slice(0,-3);if(code===400&&/could not be geocoded/i.test(body)){code=200;body=JSON.stringify({unmatched:true,taxRateInfo:[]})}res.writeHead([200,400,429].includes(code)?code:502,{'Content-Type':'application/json'}).end(code===200?body:'{}')}).stdin.end('url = "https://services.maps.cdtfa.ca.gov/api/taxrate/GetRateByAddress?'+new URLSearchParams({address,city,zip})+'"\n')
}catch{res.writeHead(400).end()}
})
}).listen(process.argv.includes('--test')?0:49276,'127.0.0.1',()=>{
origin='http://127.0.0.1:'+server.address().port
console.log('Motor Desk',origin,'Keep this window open. Press Control-C to stop.')
if(process.argv.includes('--test'))fetch(origin+'/rate',{method:'POST',headers:{Origin:origin},body:JSON.stringify({address:'1 Dr Carlton B Goodlett Pl',city:'San Francisco',zip:'94102'})}).then(r=>r.text()).then(console.log).finally(()=>server.close())
else execFile('/usr/bin/open',[origin])
})

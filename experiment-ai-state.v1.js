(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else api.install(root);
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const CHANNEL='science-lab.experiment-state.v1';
  const READOUTS={readChip:'温度计读数',tempText:'温度',timeText:'时间',powerText:'加热功率',
    tPill:'温度（℃）',gasPill:'管内紫色程度（%）',crystalPill:'冷板附着程度（%）',
    massReadout:'质量',volumeValue:'体积',scaleReadout:'天平读数',cylinderReadout:'量筒读数',thermoReadout:'温度计读数',
    lab14WaterReadout:'水体积',lab14AlcoholReadout:'酒精体积',lab14MixReadout:'混合体积',
    gaugeText:'仪表示数',scaleRead:'测力计读数（N）',meterText:'传声现象',
    pitchReadout:'钢尺',loudReadout:'音叉',waveReadout:'波形状态',summaryReadout:'归纳状态',
    angleReadout:'入射角',reflectReadout:'反射角',planeReadout:'光线平面',refractReadout:'折射角',mediumReadout:'介质',
    motionReadout:'运动状态',meterReadout:'仪表',uReadout:'电压',iReadout:'电流',rReadout:'电阻',
    measureReadout:'测量值',timeReadout:'计时',levelReadout:'液面',currentReadout:'电流',protectionReadout:'保护状态',
    voltageReadout:'电压',modelReadout:'模型',chargeReadout:'电荷',sourceReadout:'电源'};
  // Older experiment shells expose different, explicitly identified output
  // nodes. New shells use titleN/readN pairs or data-science-ai-readout.
  // A missing or hidden output is omitted, never inferred from a model variable.
  const LAB_READOUTS={
    '1':[['readingPhase','测温阶段'],['readCue','读数状态']],
    '2':[['tempPill','温度计读数（℃）'],['timePill','计时'],['bathTempText','水浴温度'],['flowPill','热传递'],['powerText','火力设定']],
    '3':[['guide','当前观察']],
    '4':[['tempPill','温度'],['timePill','时间'],['heatPill','加热状态'],['boilPill','沸腾状态'],['samplePill','采样状态']],
    '5':[['reading','蒸发现象']],
    '6':[['#material-spring .reading','弹簧观察'],['#material-rubber .reading','橡皮筋观察'],['#material-clay .reading','橡皮泥观察']],
    '9':[['timer','模拟计时']],
    '10':[['rightLoadPill','右盘砝码'],['riderPill','游码'],['resultPill','称量结果']],
    '11':[['obsMaterial','材料'],['obsVolume','体积'],['obsMass','质量']],
    '12-1':[['obsLiquidM1','空容器质量'],['obsLiquidV','液体体积'],['obsLiquidM2','总质量'],['obsLiquidMass','液体质量'],['obsLiquidDensity','液体密度']],
    '12-2':[['obsSolidMass','固体质量'],['obsSolidV1','初始体积'],['obsSolidV2','总体积'],['obsSolidVolume','固体体积'],['obsSolidDensity','固体密度']],
    '13':[['readout','扩散观察']],
    '14':[['lab14WaterReadout','水源量筒剩余体积'],['lab14AlcoholReadout','酒精源量筒剩余体积'],['lab14MixReadout','混合量筒显示'],['obsGapWater','已加水'],['obsGapAlcohol','已加酒精'],['obsGapTheory','加入量合计'],['obsGapMeasured','模拟读数'],['obsGapDelta','体积差']],
    '15':[['reading','分子引力观察']],
    '16':[['r16Spec','尺与被测物'],['r16Cue','读尺状态']],
    '17':[['p17Cue','计时状态']],
    '18':[['digits','秒表示数（s）']],
    '19':[['sampleName','材料'],['pressure','压力（N）'],['compression','压缩量（mm）']],
    '20':[['observation20','小球运动观察']],
    '21':[['live','拉力']],
    '22':[], '23':[['cue','当前观察提示']], '24':[['cue','运动观察提示'],['phase','慢镜头或回放状态']],
    '25':[['signal','小车运动状态'],['reading','当前运动观察']],
    '26':[['forceL','左侧悬挂'],['forceR','右侧悬挂'],['armTextL','左力臂'],['armTextR','右力臂'],['settingL','左挂点'],['settingR','右挂点']],
    '26-1':[['heightMark','重物提升高度'],['travelMark','绳端移动距离']],
    '27':[['pressure','压力（N）'],['area','受力面积（cm²）'],['compression','模拟凹陷（mm）']],
    '28':[], '29':[],
    '30':[['liquidLabel','液体'],['densityPill','液体密度'],['depthPill','探头深度'],['gaugeText','压强计示数']],
    '30-1':[['tubeNote','管内状态'],['tiltLabel','玻璃管设定'],['pressureLabel','气压显示'],['readingNote','读数线状态'],['heightLabel','读数线高度']],
    '30-2':[['paperRead','纸条观察'],['wideSpeed','宽管流速'],['wideHead','宽管压强水头'],['narrowSpeed','窄管流速'],['narrowHead','窄管压强水头'],['headDiff','水头差'],['flowRateValue','设定流速']],
    '31':[['scaleRead','测力计读数'],['topDepth','上表面深度'],['topForce','上表面压力'],['bottomDepth','下表面深度'],['bottomForce','下表面压力'],['netValue','当前观察','netCaption'],['netDetail','观察说明']],
    '32':[['readout','测力计数显（N）'],['amount','圆柱及浸入量显示']],
    '32-1':[['readout','测力计数显'],['volume','浸入体积观察']],
    '32-2':[['eggMotion','鸡蛋浮沉状态'],['density','液体密度'],['eggLift','鸡蛋浮力'],['support','鸡蛋支持力'],['immersion','浸入情况'],['subMotion','潜艇状态'],['speed','潜艇速度'],['subLift','潜艇浮力'],['weight','潜艇重力'],['subSupport','潜艇支持力'],['mass','潜艇质量'],['subVolume','潜艇排水体积']],
    '33':[['liveText','发声观察']],
    '34':[['sourceText','声源状态'],['airPill','空气状态'],['meterText','传声现象']],
    '35':[['lengthLabel','钢尺伸出长度']],
    '36':[['incidentValue','入射角'],['reflectedValue','反射角']],
    '36-1':[['alignment','光屏观察'],['uRead','物距'],['dRead','屏距']],
    '37':[['angleReadout','入射角'],['refractReadout','折射角'],['mediumReadout','介质']],
    '38':[['eyeReading','观察状态'],['aRead','A 物距显示'],['bRead','替身 B 距镜面']],
    '39':[['uRead','物距'],['dRead','屏距'],['focusState','成像状态']],
    '40':[['uRead','物距'],['dRead','屏距'],['focusLabel','对焦状态']],
    '41':[['accommodation','调节状态'],['focusText','焦点位置']],
    '42':[['lampText','光源状态'],['inputText','入射光'],['angleText','角度'],['focusText','光斑状态'],['distanceText','屏距显示']],
    '43':[['channels','色光通道'],['colour','混合色光']],
    '44':[['rubText','摩擦状态'],['paperText','纸屑观察'],['leafText','箔片观察']],
    '51':[['cue51','发电机观察提示']],
    '52':[['reading','内能转化观察']],
    '53':[['reading','机械能转化观察']],
    '56':[['reading','能量转化观察']],
    '57':[['lcd','测力计数显'],['GValue','钩码重力']],
    '58':[['reading','加热读数说明']],
    '59':[['eventLabel','热机阶段'],['reading','热机状态'],['inletRead','进气'],['pistonRead','活塞'],['outletRead','排气']],
    '63':[['c63Cue','接线与灯泡观察']],
    '66':[['reading','电加热观察'],['wiring','接线状态'],['timer','计时'],['resistorName','电阻设置']]
  };
  function experimentPath(pathname){
    try{
      const path=decodeURIComponent(pathname);
      const match=path.match(/(?:^|\/)(physics-middle\/初中物理实验\d+(?:-\d+)?\.html)$/);
      return match?match[1]:null;
    }catch(error){return null;}
  }
  function allowedParent(origin,contentOrigin){
    if(origin==='https://lab.xingnian.net.cn') return true;
    try{
      const a=new URL(origin),b=new URL(contentOrigin);
      return [a,b].every(url=>['localhost','127.0.0.1'].includes(url.hostname)&&['http:','https:'].includes(url.protocol));
    }catch(error){return false;}
  }
  function collect(doc,path,now=Date.now()){
    // Read only explicitly named output nodes, never form values, whole pages or canvas pixels.
    const controls='input,textarea,select,button,[contenteditable],canvas';
    const blocked='table,[data-task-result],[data-task-feedback-hidden],#dataDock,#dataDrawer,#recordBody,#dataBody';
    const find=id=>id.startsWith('#')?doc.querySelector?.(id):doc.getElementById(id);
    const clean=(value,max)=>String(value||'').replace(/\s+/g,' ').trim().slice(0,max);
    function visible(el){
      if (typeof el.getClientRects!=='function') return true;
      if (!el.getClientRects().length) return false;
      const view=doc.defaultView;
      for(let node=el;node;node=node.parentElement){
        const style=view.getComputedStyle(node);
        if(node.hidden||style.display==='none'||style.visibility==='hidden'||style.visibility==='collapse'||Number(style.opacity)===0) return false;
      }
      return true;
    }
    function output(el,max=240,live=false){
      if(!el||el.matches(controls)||el.querySelector(controls)) return '';
      if(live&&(!visible(el)||el.closest?.(blocked)||el.querySelector(blocked))) return '';
      return clean(live&&typeof el.innerText==='string'?el.innerText:el.textContent,max);
    }
    const text=(ids,max=240)=>ids.map(id=>output(find(id),max)).find(Boolean)||'';
    const readouts=[],seen=new Set();
    function add(label,value){
      label=clean(label,40);value=clean(value,100);
      const key=label+'\0'+value;
      if(label&&value&&!seen.has(key)&&readouts.length<16){readouts.push({label,value});seen.add(key);}
    }
    // Explicit future-facing markup; only the marked output is read.
    const marked=doc.querySelectorAll?.('[data-science-ai-readout]')||[];
    for(const el of marked){
      const labelId=el.getAttribute('data-science-ai-label-id');
      add(labelId?output(doc.getElementById(labelId),40,true):el.getAttribute('data-science-ai-readout'),output(el,100,true));
    }
    // Current common shell supplies labels dynamically as the experiment changes.
    for(let index=1;index<=3;index++) add(output(find('title'+index),40,true),output(find('read'+index),100,true));
    const lab=path.match(/实验(\d+(?:-\d+)?)\.html$/)?.[1];
    for(const [id,label,labelId] of LAB_READOUTS[lab]||[]){
      add(labelId?output(find(labelId),40,true):label,output(find(id),100,true));
    }
    if(!Object.hasOwn(LAB_READOUTS,lab)&&!find('read1')&&!marked.length){
      // Retain compatibility with older standalone experiments outside the
      // current catalog. Release validation requires an explicit contract.
      for(const [id,label] of Object.entries(READOUTS)) add(label,output(find(id),100,true));
      add(path.endsWith('/初中物理实验3.html')?'冷凝强度（%）':'冷水扩散',output(find('coldPill'),100,true));
    }
    // The visible legacy pill grid embeds its own label and unit.
    for(const id of ['pillA','pillB','pillC','pillD']){
      const value=output(find(id),100,true);
      const parts=value.match(/^([^:：]{1,40})[:：]\s*(.+)$/);
      if(parts&&!/记录|答题|答案|结论/.test(parts[1])) add(parts[1],parts[2]);
    }
    const task=doc.querySelector?.('[data-task-summary]');
    const currentHint=doc.querySelector?.('[data-task-pop]');
    return {version:1,experimentPath:path,capturedAt:now,mode:text(['modeTag','modeChip'],100),
      status:text(['statusTag','stateTag','statusChip','stateChip'],160),step:text(['taskStep','stepNo'],80),
      task:output(task,240,true)||text(['taskText','taskTitle']),hint:output(currentHint)||text(['taskHint']),readouts};
  }
  function install(view){
    const path=experimentPath(view.location.pathname);
    if(!path||view.parent===view) return {destroy(){}};
    function receive(event){
      const data=event.data;
      if(event.source!==view.parent||!allowedParent(event.origin,view.location.origin)||!data||
        data.channel!==CHANNEL||data.type!=='snapshot-request'||typeof data.requestId!=='string'||
        !/^[a-zA-Z0-9-]{1,96}$/.test(data.requestId)||data.experimentPath!==path) return;
      view.parent.postMessage({channel:CHANNEL,type:'snapshot',requestId:data.requestId,
        state:collect(view.document,path)},event.origin);
    }
    view.addEventListener('message',receive);
    return {destroy(){view.removeEventListener('message',receive);}};
  }
  return {CHANNEL,READOUTS,LAB_READOUTS,experimentPath,allowedParent,collect,install};
});

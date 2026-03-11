function generateSlots(start,end,duration,breakStart,breakEnd){

const slots = [];

let current = new Date(`1970-01-01T${start}:00`);
const endTime = new Date(`1970-01-01T${end}:00`);

const breakStartTime = breakStart
? new Date(`1970-01-01T${breakStart}:00`)
: null;

const breakEndTime = breakEnd
? new Date(`1970-01-01T${breakEnd}:00`)
: null;

while(current < endTime){

const timeString = current.toTimeString().slice(0,5);

if(
breakStartTime &&
current >= breakStartTime &&
current < breakEndTime
){
current = new Date(current.getTime()+duration*60000);
continue;
}

slots.push(timeString);

current = new Date(current.getTime()+duration*60000);

}

return slots;
}

module.exports = generateSlots;
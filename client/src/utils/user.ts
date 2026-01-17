import { v4 as uuidv4 } from 'uuid'

export type User = {
  id: string
  name: string
  color: string
}

const colors = ['#ef4444','#3b82f6','#10b981','#f59e0b','#8b5cf6'] as const;

const randomColor = ()=>{
    return colors[Math.floor(Math.random()*colors.length)] || '#000000';
}


export const getOrCreateUser = ()=>{
    const stored = localStorage.getItem('user');
    if(stored) return JSON.parse(stored);

    const user:User = {
        id:uuidv4(),
        name: `Anonymous ${Math.floor(Math.random() * 10000)}`,
        color:randomColor()
    }

    localStorage.setItem('user',JSON.stringify(user))

    return user;

}
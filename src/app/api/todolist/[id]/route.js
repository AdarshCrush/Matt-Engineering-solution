import { prisma } from "../../../../lib/prisma";
import { NextResponse } from "next/server";



export async function DELETE(req,{params}){
            const {id} =  params

    try {
         const res=   await prisma.todo.delete({
             where: { id : id}, 
            });
    return NextResponse.json({ message: "Deleted this data" ,res});
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}


export async function GET(req,{params}){
            const {id} =  params

    try {
         const res=   await prisma.todo.findUnique({
             where: { id : id}, 
            });
    return NextResponse.json({ message: "Deleted this data" ,res});
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
 
export async function PUT(req,{params}){
            const {id} =  params
            const {title,notes}=await req.json()

    try {
         const res=   await prisma.todo.update({
             where: { id : id}, 
             data:{title,notes}
            });
    return NextResponse.json({ message: "Deleted this data" ,res});
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

import prisma from "../PrismaClient/prisma.client";
import { makeResponse } from "../utils/makeResponse";

export async function getCategoriesService(payload: any){
    const userId = payload.user.id

    try {
        const data = await prisma.categories.findMany({
        where:{
            user_id:userId
        }
    })
    return makeResponse(true, "Categories fetched sucessfully", data)
    } catch (error) {
        return makeResponse(false, "Error fetching categories",[])
    }
}

export async function getCategoriesdPaginatedService(paylaod: any){
    const { page=1, limit= 10} = paylaod.query;
    const userId = paylaod.user.id;

    console.log(page, limit, userId)
    try {
        const total = await prisma.categories.count({
            where: {
                user_id:userId
            }
        })
        const data = await prisma.categories.findMany({
            where:{
                user_id: userId
            },
            skip: (Number(page) -1 ) * Number(limit),
            take: Number(limit)
        })

        return makeResponse(true, "Paginated Cateogries success", {
            data,
            page: Number(page),
            limit: Number(limit),
            total,
            totalPage: Math.ceil(total / Number(limit))
        })
    } catch (error) {
        return makeResponse(false, "Getting category by pagination failed", [])
    }
}

export async function addCategoriesService(payload: any){
    const { name } = payload.body
    const userId = payload.user.id

    try {
        const data = await prisma.categories.create({
            data: {
                name,
                users:{
                    connect:{
                        id: userId
                    }
                }
            }
        })
        return makeResponse(true, "Category added successfully", data);
    } catch (error) {
        return makeResponse(false, "Failed adding cateogry", [])
    }
}

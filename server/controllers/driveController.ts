
import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source.js';
import { Item } from '../entities/Item.js';
import { IsNull } from 'typeorm';


const itemRepository = AppDataSource.getRepository(Item);


interface AuthRequest extends Request {
    user: {
        id: string;
    };
}

export const createFolder = async (req: AuthRequest, res: Response) => {
    console.log(req);
    try {
        const {name, parentId} = req.body;
        
        const userId = req.user.id;
        
        const folder = itemRepository.create({
            name, type: 'folder',
            user: {id: userId},
            parent: parentId ? {id: parentId} : null
        });
        
        await itemRepository.save(folder);
        res.status(201).json(folder);
    } catch (error) {
        res.status(500).json({message: 'Folder creation failed', error});
    }
    
};

export const uploadFile = async (req: any, res: Response) => {
    try {
        
        // console.log("Up",req.file);
        // return res.status(201).json({message: "File is coming"});
        
        
        if(!req.file){
            return res.status(400).json({message: "No file provided"});
        } 
        
        const {parentId} = req.body;
        const file = req.file as any;

        const newItem = itemRepository.create({
            name: file.originalname,
            type: 'file',
            url: file.path,
            cloudinaryId: file.filename,
            user: {id: req.user.id},
            parent: (parentId && parentId !== 'null' && parentId!=='') ? {id: parentId} : null
        });
        
        await itemRepository.save(newItem);
        res.status(201).json(newItem);
    } catch (error) {
        res.status(500).json({ message: "File save failed", error });
    }
}

export const getItems = async (req: any, res: Response) =>{
    try {
        const { folderId } = req.params;
        const userId = req.user.id;
        
        const items = await itemRepository.find({
            where: {
                user: {
                    id: userId
                },
                parent: folderId === 'root' ? IsNull() : {id: folderId}
            },
            order: {type: 'DESC', name: 'ASC'}
        })
        
        console.log("get items",items);
        return res.json({ items });
        
    } catch (error) {
        res.status(500).json({ message: "Fetch failed", error });
    }
}


export const getRootItems = async (req: any, res: Response) =>{
    try {
        const userId = req.user.id;
        
        const items = await itemRepository.find({
            where: {
                user: {
                    id: userId
                },
                parent: IsNull()
            },
            order: {type: 'DESC', name: 'ASC'}
        })
        
        // console.log(items);
        return res.status(200).json({items})
    } catch (error) {
        res.status(500).json({ message: "Fetch failed", error });
    }
}
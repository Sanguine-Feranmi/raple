export const categories = [
  { id: 1, name: 'Photos',    count: '2451 photos', icon: 'Image'    },
  { id: 2, name: 'Video',     count: '31 videos',   icon: 'Video'    },
  { id: 3, name: 'Audio',     count: '19 photos',   icon: 'Music'    },
  { id: 4, name: 'Documents', count: '961 files',   icon: 'FileText' },
  { id: 5, name: 'Others',    count: '61 Files',    icon: 'File'     },
];

export const myFiles = [
  { id:1,  starred:false, name:'Designerzafor.',                                          type:'Zip File',    size:'512 MB',  date:'24 May, 2020 at 5:30 PM',  isFolder:true,  isShared:false },
  { id:2,  starred:true,  name:'@designerzafor at twitter',                               type:'Compressed',  size:'128 MB',  date:'8 Sep, 2020 at 5:30 PM',   isFolder:true,  isShared:false },
  { id:3,  starred:false, name:'Dribbble, Behance & Portfolio Project List & Details',    type:'PDF file',    size:'128 MB',  date:'1 Feb, 2020 at 12:43 PM',  isFolder:true,  isShared:false },
  { id:4,  starred:true,  name:'Templatecookie Logo v1.0',                                type:'PDF file',    size:'12 MB',   date:'17 Oct, 2020 at 12:43 PM', isFolder:false, isShared:true  },
  { id:5,  starred:false, name:'Templatecookie',                                          type:'Folder',      size:'1.2 GB',  date:'22 Oct, 2020 at 12:43 PM', isFolder:true,  isShared:false },
  { id:6,  starred:false, name:'Templatecookie - Themeforest Templates',                  type:'Zip File',    size:'128 MB',  date:'1 Feb, 2020 at 5:30 PM',   isFolder:true,  isShared:true  },
  { id:7,  starred:false, name:'Codeshikhi',                                              type:'PDF file',    size:'256 MB',  date:'17 Oct, 2020 at 12:43 PM', isFolder:true,  isShared:false },
  { id:8,  starred:true,  name:'Echotemplate Logo v1.0',                                  type:'Compressed',  size:'1.2 GB',  date:'24 May, 2020 at 12:43 PM', isFolder:false, isShared:false },
  { id:9,  starred:false, name:'Echotemplate',                                            type:'Zip File',    size:'14.6 GB', date:'1 Feb, 2020 at 5:30 PM',   isFolder:true,  isShared:false },
  { id:10, starred:false, name:'Zakirsoft Logo v1.0',                                     type:'Compressed',  size:'16 MB',   date:'22 Oct, 2020 at 12:43 PM', isFolder:false, isShared:false },
  { id:11, starred:false, name:'Zakirsoft Logo v2.0',                                     type:'Folder',      size:'18.7 GB', date:'24 May, 2020 at 5:30 PM',  isFolder:true,  isShared:false },
  { id:12, starred:true,  name:'Zakirsoft',                                               type:'PDF file',    size:'128 MB',  date:'21 Sep, 2020 at 5:30 PM',  isFolder:true,  isShared:false },
];

export const sharedFiles = [
  ...myFiles.filter(f => f.isShared),
  { id:13, starred:false, name:'File name', type:'Zip File',   size:'512 MB',  date:'24 May, 2020 at 5:30 PM',  isFolder:false, isShared:true },
  { id:14, starred:false, name:'File name', type:'Compressed', size:'128 MB',  date:'8 Sep, 2020 at 5:30 PM',   isFolder:false, isShared:true },
  { id:15, starred:true,  name:'File name', type:'PDF file',   size:'128 MB',  date:'1 Feb, 2020 at 12:43 PM',  isFolder:false, isShared:true },
  { id:16, starred:false, name:'File name', type:'Zip File',   size:'14.6 GB', date:'1 Feb, 2020 at 5:30 PM',   isFolder:false, isShared:true },
  { id:17, starred:true,  name:'File name', type:'Zip File',   size:'128 MB',  date:'21 Sep, 2020 at 5:30 PM',  isFolder:false, isShared:true },
];

export const storageUsed  = 3.71;
export const storageTotal = 15;

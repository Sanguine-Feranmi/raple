export const sampleCode = `html, body {
  height: 100%;
}

<div class="zone">
  <button>
    <span class="bodymovin"></span>
    <span class="text">Purchase now</span>
  </button>
</div>`;

export const fileTreeData = [
  {
    name: 'File Name', type: 'file',
    children: [
      {
        name: 'File Name', type: 'file',
        children: [
          {
            name: 'File Name', type: 'file',
            children: [{ name: 'File Name', type: 'file' }],
          },
        ],
      },
    ],
  },
  {
    name: 'Folder Name', type: 'folder',
    children: [
      {
        name: 'Folder Name', type: 'folder',
        children: [
          {
            name: 'Folder Name', type: 'folder',
            children: [{ name: 'Folder Name', type: 'folder' }],
          },
        ],
      },
    ],
  },
];

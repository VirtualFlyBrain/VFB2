---
title: "Downloading Images from VFB Using VFBconnect"
linkTitle: "Downloading Images via API"
weight: 414
description: >
  This guide shows you how to use VFBconnect to download skeletons, meshes and image volumes from Virtual Fly Brain (VFB), by dataset or by neuron type.
---

{{< workshop url="/sessions/session-3-visualisation/" title="Session 3 · Visualisation" >}}

[VFBconnect](/docs/tools/vfb-connect/) is VFB's Python package. It can find the images you want and save the files to a folder. If you only need the images you have open in the viewer, [Tools → Download Contents](/docs/website-features/download/) is quicker.

## Install VFBconnect

```bash
pip install vfb-connect
```

Then connect to VFB:

```python
from vfb_connect import vfb
```

## Choose a file type

| Type | What it is | Notes |
|---|---|---|
| `swc` | Neuron skeleton | Only for images of neurons that have a skeleton |
| `obj` | 3D surface mesh | Available for most images |
| `nrrd` | Image volume, aligned to the template | [Download these separately](#download-image-volumes-nrrd), as shown below |

Every image is aligned to one or more templates, and you need to say which one you want. `vfb.get_templates()` lists them. These examples use `JRC2018Unisex`, an adult brain template.

## Download images from a dataset

List the datasets to find the ID of the one you want:

```python
datasets = vfb.get_datasets()
print(datasets[['id', 'label']])
```

Get the IDs of the images in it, then download them. This example takes the first five images from `Ito2013`, as meshes:

```python
image_ids = vfb.get_instances_by_dataset('Ito2013', return_id_only=True)

vfb.get_images(image_ids[:5], template='JRC2018Unisex',
               image_folder='Ito2013_obj', image_type='obj')
```

If an image has no file of the type you asked for, VFBconnect prints a warning and skips it.

## Download images of a neuron type

Use the name of the neuron type as it appears in VFB. This example downloads skeletons:

```python
vfb.get_images_by_type('mushroom body output neuron 1', template='JRC2018Unisex',
                       image_folder='MBON1_swc', image_type='swc')
```

## See what you downloaded

Each folder includes a `manifest.tsv` file, which lists the name, VFB ID, dataset, licence and file name of every image in it:

```python
import pandas as pd

manifest = pd.read_csv('Ito2013_obj/manifest.tsv', sep='\t', index_col=0)
print(manifest[['id', 'label', 'license', 'filename']])
```

Please check the licence, and cite the original dataset, before you reuse an image.

## Download image volumes (NRRD)

Don't use `get_images` for NRRD files: VFBconnect 2.4.9 saves them as text, which damages them. Download them from their links instead:

```python
import os
import requests

template_id = 'VFB_00101567'  # JRC2018Unisex
os.makedirs('Ito2013_nrrd', exist_ok=True)

for image_id in image_ids[:5]:
    for channel in vfb.term(image_id).channel_images:
        url = channel.image.image_nrrd
        if url and template_id in url:
            response = requests.get(url, timeout=60)
            response.raise_for_status()
            with open(f'Ito2013_nrrd/{image_id}.nrrd', 'wb') as f:
                f.write(response.content)
```

## Large downloads

Please download one file at a time, as these examples do. Ask `get_images` for no more than 2,500 images per folder, because it writes a new manifest for each batch of 2,500.

If you need a whole connectome or a very large set of images, email [data@virtualflybrain.org](mailto:data@virtualflybrain.org) first and we can suggest the best way to get it.

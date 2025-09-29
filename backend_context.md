# Example mm usage
```python
from vset_utils.vset_select import get_mediamanager, get_videosets

videosets = get_videosets()
videoset_names = videosets.names # List of available video set names
for name in videoset_names:
	cameras = videosets[name].cameras # List of camera names in the video set

```
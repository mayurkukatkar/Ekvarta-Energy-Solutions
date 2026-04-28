import urllib.request
import re

url = "https://www.pexels.com/search/videos/solar%20panel/"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read().decode('utf-8')
    links = re.findall(r'https://videos\.pexels\.com/video-files/[^"\'\s]+\.mp4', html)
    print("Found links:", list(set(links))[:5])
except Exception as e:
    print(e)

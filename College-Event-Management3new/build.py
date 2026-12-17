import re
h=open('index.html').read()
h=h.replace('<link rel="stylesheet" href="css/style.css">','<style>'+open('css/style.css').read()+'</style>')
h=re.sub(r'<script src="(.*?)"></script>',lambda m:'<script>'+open(m[1]).read()+'</script>',h)
open('college-events.html','w').write(h)

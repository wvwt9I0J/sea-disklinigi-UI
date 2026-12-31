import bpy
import bmesh
import math
import os
from mathutils import Vector

OUT_GLB = r"C:\Users\DENİZ\Desktop\BDY company işler ve belgeler\UI tasarımlar örnek\sea-disklinigi-UI\frontend-next\public\models\dental-sculpture.glb"
OUT_PNG = r"C:\Users\DENİZ\Desktop\BDY company işler ve belgeler\UI tasarımlar örnek\sea-disklinigi-UI\frontend-next\public\media\dental-sculpture-poster.png"

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def set_in(bsdf, names, val):
    for n in names:
        if n in bsdf.inputs:
            bsdf.inputs[n].default_value = val
            return

# Warm carved travertine / matte ivory sculpture shader (NO white glossy plastic!)
def make_travertine_mat(name, base=(0.76, 0.70, 0.63, 1.0), rough=0.68):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    set_in(bsdf, ["Base Color"], base)
    set_in(bsdf, ["Roughness"], rough)
    set_in(bsdf, ["Metallic"], 0.0)
    set_in(bsdf, ["Coat Weight", "Clearcoat"], 0.08)
    set_in(bsdf, ["Subsurface Weight", "Subsurface"], 0.04)
    return mat

def make_carved_cavity_mat():
    mat = bpy.data.materials.new("CarvedArchShadowMat")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    set_in(bsdf, ["Base Color"], (0.14, 0.10, 0.08, 1.0))
    set_in(bsdf, ["Roughness"], 0.88)
    set_in(bsdf, ["Metallic"], 0.0)
    return mat

def make_ivory_root_mat():
    mat = bpy.data.materials.new("SculptedIvoryMat")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    set_in(bsdf, ["Base Color"], (0.82, 0.78, 0.73, 1.0))
    set_in(bsdf, ["Roughness"], 0.48)
    set_in(bsdf, ["Metallic"], 0.0)
    set_in(bsdf, ["Coat Weight", "Clearcoat"], 0.16)
    return mat

def make_obsidian_titanium_mat():
    mat = bpy.data.materials.new("DarkTitaniumMat")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    set_in(bsdf, ["Base Color"], (0.28, 0.30, 0.34, 1.0))
    set_in(bsdf, ["Metallic"], 0.92)
    set_in(bsdf, ["Roughness"], 0.30)
    return mat

def make_hairline_cobalt_mat():
    mat = bpy.data.materials.new("HairlineCobaltMat")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    set_in(bsdf, ["Base Color"], (0.0, 0.05, 0.46, 1.0))
    set_in(bsdf, ["Metallic"], 0.85)
    set_in(bsdf, ["Roughness"], 0.22)
    return mat

def smooth_obj(obj):
    for p in obj.data.polygons:
        p.use_smooth = True

# ------------------------------------------------------------------
# 1. ORGANIC SCULPTED IVORY BASE CROWN + 3 ANATOMICAL ROOTS
# ------------------------------------------------------------------
def create_sculpted_molar_base(parent, ivory_mat):
    bm = bmesh.new()
    u_steps = 84
    v_steps = 44
    grid = []
    for iv in range(v_steps + 1):
        t = iv / v_steps  # 0 top transition ledge (z=0.38) -> 1 bottom bifurcation (z=-0.35)
        z = 0.40 - t * 0.72
        row = []
        for iu in range(u_steps):
            theta = (iu / u_steps) * 2.0 * math.pi
            ct, st = math.cos(theta), math.sin(theta)
            sq = 1.0 / ((abs(ct) ** 2.8 + abs(st) ** 2.8) ** (1.0 / 2.8))
            # Slightly irregular eroded travertine rim at upper boundary
            erode = 0.045 * math.sin(theta * 5.0 + 0.4) + 0.025 * math.cos(theta * 11.0)
            r_env = (1.06 - 0.28 * (t ** 1.25)) + erode * (1.0 - t)
            x = ct * sq * r_env * 1.05
            y = st * sq * r_env * 0.94
            z_mod = z + (erode * 0.55 if t < 0.25 else 0.0)
            row.append(bm.verts.new((x, y, z_mod)))
        grid.append(row)

    for iv in range(v_steps):
        for iu in range(u_steps):
            inext = (iu + 1) % u_steps
            bm.faces.new((grid[iv][iu], grid[iv][inext], grid[iv+1][inext], grid[iv+1][iu]))
    bm.faces.new(grid[0])
    bm.faces.new(grid[-1][::-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

    mesh = bpy.data.meshes.new("MolarBaseMesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("MolarCrown", mesh)
    scene.collection.objects.link(obj)
    obj.data.materials.append(ivory_mat)
    obj.parent = parent
    smooth_obj(obj)
    return obj

def create_organic_root(name, base_xy, bend_xy, length, rad_top, parent, mat):
    bm = bmesh.new()
    rings = 36
    segs = 32
    grid = []
    for ir in range(rings + 1):
        t = ir / rings
        z = 0.02 - t * length
        # Smooth organic anatomical root taper with soft rounded apex
        r = rad_top * (1.0 - 0.48 * (t ** 1.15))
        if t > 0.80:
            u = (t - 0.80) / 0.20
            r *= math.sqrt(max(0.001, 1.0 - u * u))
        cx = base_xy[0] * (0.78 + 0.35 * (t ** 0.7)) + bend_xy[0] * (t ** 2.3)
        cy = base_xy[1] * (0.78 + 0.35 * (t ** 0.7)) + bend_xy[1] * (t ** 2.3)
        row = []
        for iseg in range(segs):
            ang = (iseg / segs) * 2.0 * math.pi
            flute = 1.0 - 0.05 * math.cos(2.0 * ang)
            row.append(bm.verts.new((cx + math.cos(ang) * r * flute, cy + math.sin(ang) * r * 1.12, z)))
        grid.append(row)

    for ir in range(rings):
        for iseg in range(segs):
            inext = (iseg + 1) % segs
            bm.faces.new((grid[ir][iseg], grid[ir][inext], grid[ir+1][inext], grid[ir+1][iseg]))
    bm.faces.new(grid[0][::-1])
    bm.faces.new(grid[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name + "Mesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    obj.data.materials.append(mat)
    obj.parent = parent
    smooth_obj(obj)
    return obj

# ------------------------------------------------------------------
# 2. CARVED 3-TIER ARCHITECTURAL COLONNADE CROWN (COLOSSEUM-TOOTH HOMAGE)
# ------------------------------------------------------------------
def create_colonnade_tier(name, radius_x, radius_y, z_base, height, num_arches, arc_fraction, start_angle, stone_mat, cavity_mat, parent):
    bm_stone = bmesh.new()
    bm_cavity = bmesh.new()

    wall_thick = 0.085
    cornice_h = 0.036
    # Inner dark backing cylinder for recessed arch shadows
    segs = num_arches * 2
    for iseg in range(segs):
        t0 = iseg / segs
        t1 = (iseg + 1) / segs
        if t0 > arc_fraction:
            break
        a0 = start_angle + t0 * 2.0 * math.pi
        a1 = start_angle + min(t1, arc_fraction) * 2.0 * math.pi
        r_in_x = radius_x - wall_thick * 0.72
        r_in_y = radius_y - wall_thick * 0.72
        p00 = bm_cavity.verts.new((math.cos(a0)*r_in_x, math.sin(a0)*r_in_y, z_base))
        p10 = bm_cavity.verts.new((math.cos(a1)*r_in_x, math.sin(a1)*r_in_y, z_base))
        p11 = bm_cavity.verts.new((math.cos(a1)*r_in_x, math.sin(a1)*r_in_y, z_base + height - cornice_h))
        p01 = bm_cavity.verts.new((math.cos(a0)*r_in_x, math.sin(a0)*r_in_y, z_base + height - cornice_h))
        bm_cavity.faces.new((p00, p10, p11, p01))

    # Carved pillars + arched entablature bands
    def add_box(bm, cx, cy, cz, sx, sy, sz, rot_z):
        mat_rot = Matrix.Rotation(rot_z, 4, 'Z')
        mat_loc = Matrix.Translation((cx, cy, cz))
        bmesh.ops.create_cube(bm, size=1.0, matrix=mat_loc @ mat_rot @ Matrix.Diagonal((sx, sy, sz, 1.0)))

    from mathutils import Matrix
    max_arches = int(num_arches * arc_fraction)
    for i in range(max_arches):
        ang = start_angle + (i / num_arches) * 2.0 * math.pi
        nx, ny = math.cos(ang), math.sin(ang)
        px = nx * radius_x
        py = ny * radius_y
        # Slender sculpted pier/column
        add_box(bm_stone, px, py, z_base + height * 0.48, wall_thick, 0.052, height * 0.92, ang)
        # Stepped cornice block spanning to next arch
        ang_mid = start_angle + ((i + 0.5) / num_arches) * 2.0 * math.pi
        mx = math.cos(ang_mid) * (radius_x + 0.012)
        my = math.sin(ang_mid) * (radius_y + 0.012)
        span = (2.0 * math.pi * radius_x / num_arches) * 1.12
        # Top entablature frieze + bottom plinth ring
        add_box(bm_stone, mx, my, z_base + height - cornice_h * 0.5, wall_thick * 1.35, span, cornice_h * 1.35, ang_mid)
        add_box(bm_stone, mx, my, z_base + cornice_h * 0.4, wall_thick * 1.25, span, cornice_h, ang_mid)
        # Arch spandrel lintel
        add_box(bm_stone, mx, my, z_base + height - cornice_h * 1.6, wall_thick * 0.92, span * 0.78, cornice_h * 1.1, ang_mid)

    bmesh.ops.recalc_face_normals(bm_stone, faces=bm_stone.faces)
    bmesh.ops.recalc_face_normals(bm_cavity, faces=bm_cavity.faces)

    m_stone = bpy.data.meshes.new(name + "StoneMesh")
    bm_stone.to_mesh(m_stone)
    bm_stone.free()
    o_stone = bpy.data.objects.new(name, m_stone)
    scene.collection.objects.link(o_stone)
    o_stone.data.materials.append(stone_mat)
    o_stone.parent = parent

    m_cav = bpy.data.meshes.new(name + "CavityMesh")
    bm_cavity.to_mesh(m_cav)
    bm_cavity.free()
    o_cav = bpy.data.objects.new(name + "_Cavity", m_cav)
    scene.collection.objects.link(o_cav)
    o_cav.data.materials.append(cavity_mat)
    o_cav.parent = parent
    return o_stone

# ------------------------------------------------------------------
# 3. DARK SURGICAL TITANIUM CORE + RAZOR HAIRLINE CBCT CALIBRATION RING
# ------------------------------------------------------------------
def create_titanium_core(parent, mat):
    bm = bmesh.new()
    segs = 44
    rings = 72
    grid = []
    for ir in range(rings + 1):
        t = ir / rings
        z = -1.45 + t * 1.55
        if t < 0.08:
            r = 0.16 * math.sin((t / 0.08) * math.pi * 0.5)
        elif t < 0.74:
            u = (t - 0.08) / 0.66
            base_r = 0.16 + 0.10 * u
            row = []
            for iseg in range(segs):
                ang = (iseg / segs) * 2.0 * math.pi
                phase = (u * 8.0 - (iseg / segs)) * 2.0 * math.pi
                thread = max(0.0, math.sin(phase)) ** 2.0 * 0.042 * math.sin(u * math.pi)
                r = base_r + thread
                row.append(bm.verts.new((math.cos(ang)*r, math.sin(ang)*r, z)))
            grid.append(row)
            continue
        else:
            u = (t - 0.74) / 0.26
            r = 0.27 * (1.0 - 0.28 * u)
        row = [bm.verts.new((math.cos(iseg/segs*2*math.pi)*r, math.sin(iseg/segs*2*math.pi)*r, z)) for iseg in range(segs)]
        grid.append(row)
    for ir in range(len(grid)-1):
        for iseg in range(segs):
            inext = (iseg+1) % segs
            bm.faces.new((grid[ir][iseg], grid[ir][inext], grid[ir+1][inext], grid[ir+1][iseg]))
    bm.faces.new(grid[0][::-1])
    bm.faces.new(grid[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new("ImplantCoreMesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new("ImplantCore", mesh)
    scene.collection.objects.link(obj)
    obj.data.materials.append(mat)
    obj.parent = parent
    smooth_obj(obj)
    return obj

def create_hairline_ring(name, maj_r, min_r, loc, rot, mat, parent):
    bm = bmesh.new()
    m_segs, n_segs = 112, 10
    grid = []
    for i in range(m_segs):
        th = (i / m_segs) * 2.0 * math.pi
        ct, st = math.cos(th), math.sin(th)
        row = []
        for j in range(n_segs):
            ph = (j / n_segs) * 2.0 * math.pi
            r = maj_r + min_r * math.cos(ph)
            row.append(bm.verts.new((r * ct, r * st, min_r * math.sin(ph))))
        grid.append(row)
    for i in range(m_segs):
        inext = (i + 1) % m_segs
        for j in range(n_segs):
            jnext = (j + 1) % n_segs
            bm.faces.new((grid[i][j], grid[inext][j], grid[inext][jnext], grid[i][jnext]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name + "Mesh")
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    obj.location = loc
    obj.rotation_euler = rot
    obj.data.materials.append(mat)
    obj.parent = parent
    smooth_obj(obj)
    return obj

# Assemble Museum Sculpture
assembly = bpy.data.objects.new("SeaDentalAssembly", None)
scene.collection.objects.link(assembly)

ivory_mat = make_ivory_root_mat()
stone_outer = make_travertine_mat("TravertineOuter", (0.78, 0.72, 0.65, 1.0), 0.72)
stone_inner = make_travertine_mat("TravertineInner", (0.64, 0.56, 0.49, 1.0), 0.78)
cavity_mat = make_carved_cavity_mat()
titanium_mat = make_obsidian_titanium_mat()
cobalt_mat = make_hairline_cobalt_mat()

molar_base = create_sculpted_molar_base(assembly, ivory_mat)
# 3 realistic anatomical molar roots (mesiobuccal, distobuccal, palatal)
create_organic_root("RootMesial", (-0.48, 0.16), (-0.18, 0.06), 1.48, 0.36, molar_base, ivory_mat)
create_organic_root("RootDistal", (0.50, 0.10), (0.14, -0.05), 1.42, 0.34, molar_base, ivory_mat)
create_organic_root("RootPalatal", (0.02, -0.44), (-0.06, -0.14), 1.38, 0.32, molar_base, ivory_mat)

# Carved 3-Tier Concentric Classical Colonnades integrated into the upper molar crown!
colonnade_group = bpy.data.objects.new("VeneerShell", None)
scene.collection.objects.link(colonnade_group)
colonnade_group.parent = assembly

# Outer Tier 1 (Full 360 sculpted base gallery)
create_colonnade_tier("ColonnadeTier1", 1.02, 0.92, 0.32, 0.28, 30, 1.0, 0.0, stone_outer, cavity_mat, colonnade_group)
# Outer Tier 2 (Dramatic partial broken-ruin amphitheater wall!)
create_colonnade_tier("ColonnadeTier2", 0.98, 0.88, 0.60, 0.30, 28, 0.78, -0.35, stone_outer, cavity_mat, colonnade_group)
# Outer Tier 3 (High crescent crest wall just like Colosseum silhouette!)
create_colonnade_tier("ColonnadeTier3", 0.94, 0.84, 0.90, 0.32, 26, 0.48, 0.55, stone_outer, cavity_mat, colonnade_group)
# Inner concentric amphitheater galleries visible inside the open occlusal basin!
create_colonnade_tier("InnerGallery1", 0.72, 0.64, 0.44, 0.42, 22, 1.0, 0.15, stone_inner, cavity_mat, colonnade_group)
create_colonnade_tier("InnerGallery2", 0.48, 0.42, 0.48, 0.32, 16, 1.0, 0.0, stone_inner, cavity_mat, colonnade_group)

# Coaxial Dark Titanium Implant Core nestled cleanly inside the root axis
implant = create_titanium_core(assembly, titanium_mat)
implant.location = (0.0, 0.0, -0.08)

# Ultra-fine architectural calibration hairlines (NO thick toy rings!)
cbct = bpy.data.objects.new("CBCTScanRings", None)
scene.collection.objects.link(cbct)
cbct.parent = assembly
create_hairline_ring("AxisRingOuter", 1.56, 0.0055, (0, 0, 0.52), (0.22, -0.14, 0.0), cobalt_mat, cbct)
create_hairline_ring("AxisRingLower", 1.28, 0.0040, (0, 0, -0.58), (-0.12, 0.10, 0.0), titanium_mat, cbct)

# Export GLB
os.makedirs(os.path.dirname(OUT_GLB), exist_ok=True)
bpy.ops.export_scene.gltf(
    filepath=OUT_GLB,
    export_format='GLB',
    export_apply=True,
    export_materials='EXPORT',
    export_lights=False,
    export_yup=True,
)
print(f"[BLENDER V2 GLB] Exported {OUT_GLB} ({os.path.getsize(OUT_GLB)//1024} KB)")

# Dramatic Caravaggio Museum Chiaroscuro Studio Render
cam_data = bpy.data.cameras.new("MuseumCam")
cam_data.lens = 58
cam_obj = bpy.data.objects.new("MuseumCam", cam_data)
scene.collection.objects.link(cam_obj)
cam_obj.location = (3.4, -4.6, 1.65)
cam_obj.rotation_euler = (Vector((0, 0, 0.05)) - cam_obj.location).to_track_quat('-Z', 'Y').to_euler()
scene.camera = cam_obj

def add_light(name, loc, target, energy, size, color):
    ld = bpy.data.lights.new(name, type='AREA')
    ld.energy = energy
    ld.size = size
    ld.color = color
    lo = bpy.data.objects.new(name, ld)
    scene.collection.objects.link(lo)
    lo.location = loc
    lo.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()

add_light("MuseumKey", (4.2, -3.2, 4.5), (0, 0, 0.25), 520, 2.0, (1.0, 0.94, 0.86))
add_light("CobaltRim", (-4.4, 3.0, 2.0), (0, 0, 0.2), 240, 2.2, (0.20, 0.42, 1.0))
add_light("WarmSoftFill", (-3.5, -3.8, -1.2), (0, 0, -0.3), 75, 3.4, (0.85, 0.80, 0.74))

world = bpy.data.worlds.new("MuseumWorld")
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes.get("Background")
if bg:
    bg.inputs[0].default_value = (0.015, 0.016, 0.02, 1.0)
    bg.inputs[1].default_value = 0.22

scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = 48
scene.cycles.use_denoising = True
scene.render.resolution_x = 1200
scene.render.resolution_y = 1200
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.filepath = OUT_PNG
bpy.ops.render.render(write_still=True)
print(f"[BLENDER V2 PNG] Rendered {OUT_PNG} ({os.path.getsize(OUT_PNG)//1024} KB)")